export interface AuthEnv { DB: D1Database; AUTH_RATE_LIMIT_SECRET: string }
export interface AuthAccount { id:string; email:string; role:"seller"|"admin"; display_name:string; seller_status:"pending"|"active"|"suspended" }
const COOKIE="__Host-vendeplus_session", TTL=604800, ITERATIONS=310000, enc=new TextEncoder();
export function json(data:unknown,status=200,headers:HeadersInit={}):Response {
 const h=new Headers(headers); h.set("Content-Type","application/json; charset=utf-8"); h.set("Cache-Control","no-store"); h.set("X-Content-Type-Options","nosniff"); h.set("Referrer-Policy","no-referrer"); return new Response(JSON.stringify(data),{status,headers:h});
}
export function methodNotAllowed(allow:string):Response{return json({error:"Método não permitido."},405,{Allow:allow})}
export function validMutationRequest(r:Request):boolean {const o=r.headers.get("Origin");try{return !!o&&new URL(o).origin===new URL(r.url).origin}catch{return false}}
export async function readJson(r:Request,max=8192):Promise<Record<string,unknown>|null>{
 if(!r.headers.get("Content-Type")?.toLowerCase().startsWith("application/json"))return null;
 if(Number(r.headers.get("Content-Length")??0)>max)return null;
 const raw=await r.text(); if(enc.encode(raw).byteLength>max)return null;
 try{const v:unknown=JSON.parse(raw);return v!==null&&typeof v==="object"&&!Array.isArray(v)?v as Record<string,unknown>:null}catch{return null}
}
function b64(b:Uint8Array):string{let s="";for(const x of b)s+=String.fromCharCode(x);return btoa(s).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}
function unb64(s:string):Uint8Array{const v=s.replace(/-/g,"+").replace(/_/g,"/");return Uint8Array.from(atob(v+"=".repeat((4-v.length%4)%4)),c=>c.charCodeAt(0))}
function asArrayBuffer(bytes:Uint8Array):ArrayBuffer {
 const buffer = new ArrayBuffer(bytes.byteLength);
 new Uint8Array(buffer).set(bytes);
 return buffer;
}
async function sha(s:string):Promise<string>{return b64(new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(s))))}
async function hmac(s:string,secret:string):Promise<string>{const k=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return b64(new Uint8Array(await crypto.subtle.sign("HMAC",k,enc.encode(s))))}
export async function hashPassword(password:string):Promise<string>{
 const salt=crypto.getRandomValues(new Uint8Array(16)),key=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveBits"]);
 const bits=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:asArrayBuffer(salt),iterations:ITERATIONS},key,256);
 return `pbkdf2-sha256$${ITERATIONS}$${b64(salt)}$${b64(new Uint8Array(bits))}`;
}
export async function verifyPassword(password:string,stored:string):Promise<boolean>{
 const [alg,it,saltText,hashText]=stored.split("$"),iterations=Number(it);
 if(alg!=="pbkdf2-sha256"||!Number.isInteger(iterations)||iterations<100000||iterations>1000000||!saltText||!hashText)return false;
 try{const salt=unb64(saltText),expected=unb64(hashText),key=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveBits"]),bits=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:asArrayBuffer(salt),iterations},key,expected.length*8));if(bits.length!==expected.length)return false;let d=0;for(let i=0;i<bits.length;i++)d|=bits[i]^expected[i];return d===0}catch{return false}
}
export async function rateLimit(env:AuthEnv,r:Request,scope:string,identity:string):Promise<boolean>{
 if(!env.AUTH_RATE_LIMIT_SECRET||env.AUTH_RATE_LIMIT_SECRET.length<32)throw new Error("AUTH_RATE_LIMIT_SECRET missing or too short");
 const ip=r.headers.get("CF-Connecting-IP")??"unknown",key=await hmac(scope+"|"+ip+"|"+identity,env.AUTH_RATE_LIMIT_SECRET),now=Math.floor(Date.now()/1000),expiry=now+900;
 const row=await env.DB.prepare(`INSERT INTO rate_limits(key_hash,attempts,expires_at) VALUES(?,1,?)
 ON CONFLICT(key_hash) DO UPDATE SET attempts=CASE WHEN rate_limits.expires_at<=? THEN 1 ELSE rate_limits.attempts+1 END,
 expires_at=CASE WHEN rate_limits.expires_at<=? THEN excluded.expires_at ELSE rate_limits.expires_at END RETURNING attempts`).bind(key,expiry,now,now).first<{attempts:number}>();
 return (row?.attempts??6)<=5;
}
export function getCookie(r:Request):string|null{for(const part of (r.headers.get("Cookie")??"").split(";")){const [n,...v]=part.trim().split("=");if(n===COOKIE)return v.join("=")||null}return null}
export function sessionCookie(token:string,maxAge=TTL):string{return `${COOKIE}=${token}; Max-Age=${maxAge}; Path=/; HttpOnly; Secure; SameSite=Lax`}
export async function createSession(env:AuthEnv,id:string):Promise<string>{const token=b64(crypto.getRandomValues(new Uint8Array(32)));await env.DB.prepare("INSERT INTO sessions(token_hash,account_id,expires_at) VALUES(?,?,?)").bind(await sha(token),id,Math.floor(Date.now()/1000)+TTL).run();return token}
export async function currentAccount(env:AuthEnv,r:Request):Promise<AuthAccount|null>{const token=getCookie(r);if(!token)return null;return env.DB.prepare(`SELECT a.id,a.email,a.role,s.display_name,s.status AS seller_status FROM sessions x JOIN accounts a ON a.id=x.account_id JOIN sellers s ON s.id=a.id WHERE x.token_hash=? AND x.expires_at>? AND s.status!='suspended' LIMIT 1`).bind(await sha(token),Math.floor(Date.now()/1000)).first<AuthAccount>()}
export async function revokeSession(env:AuthEnv,r:Request):Promise<void>{const t=getCookie(r);if(t)await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha(t)).run()}
export function normalizeEmail(v:unknown):string|null{if(typeof v!=="string")return null;const e=v.trim().toLowerCase();return e.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?e:null}
