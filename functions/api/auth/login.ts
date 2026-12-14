import { type AuthEnv, createSession, json, methodNotAllowed, normalizeEmail, rateLimit, readJson, sessionCookie, validMutationRequest, verifyPassword } from "../../_shared/auth";
const DUMMY="pbkdf2-sha256$310000$MDEyMzQ1Njc4OWFiY2RlZg$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
export const onRequestPost:PagesFunction<AuthEnv>=async({request,env})=>{
 if(!validMutationRequest(request))return json({error:"Origem não permitida."},403);
 const body=await readJson(request);if(!body)return json({error:"Envie dados JSON válidos."},400);
 const email=normalizeEmail(body.email),password=typeof body.password==="string"?body.password:"";
 if(!email||password.length<1||password.length>128)return json({error:"E-mail ou senha inválidos."},400);
 if(!await rateLimit(env,request,"login",email))return json({error:"Muitas tentativas. Aguarde 15 minutos."},429,{"Retry-After":"900"});
 const account=await env.DB.prepare("SELECT a.id,a.email,a.password_hash,a.role,s.display_name,s.status AS seller_status FROM accounts a JOIN sellers s ON s.id=a.id WHERE a.email=? LIMIT 1").bind(email).first<{id:string;email:string;password_hash:string;role:"seller"|"admin";display_name:string;seller_status:"pending"|"active"|"suspended"}>();
 const valid=await verifyPassword(password,account?.password_hash??DUMMY);
 if(!account||!valid||account.seller_status==="suspended")return json({error:"E-mail ou senha inválidos."},401);
 const token=await createSession(env,account.id);
 return json({account:{id:account.id,email:account.email,displayName:account.display_name,role:account.role,sellerStatus:account.seller_status}},200,{"Set-Cookie":sessionCookie(token)});
};
export const onRequest:PagesFunction<AuthEnv>=({request})=>request.method==="OPTIONS"?new Response(null,{status:204,headers:{Allow:"POST, OPTIONS"}}):methodNotAllowed("POST, OPTIONS");
