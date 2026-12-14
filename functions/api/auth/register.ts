import { type AuthEnv, hashPassword, json, methodNotAllowed, normalizeEmail, rateLimit, readJson, sessionCookie, createSession, validMutationRequest } from "../../_shared/auth";
export const onRequestPost:PagesFunction<AuthEnv>=async({request,env})=>{
 if(!validMutationRequest(request))return json({error:"Origem não permitida."},403);
 const body=await readJson(request);if(!body)return json({error:"Envie dados JSON válidos."},400);
 const email=normalizeEmail(body.email),password=typeof body.password==="string"?body.password:"",name=typeof body.displayName==="string"?body.displayName.trim():"",whatsapp=typeof body.whatsapp==="string"?body.whatsapp.replace(/\D/g,""):"";
 if(!email||password.length<8||password.length>128||name.length<2||name.length>80||whatsapp.length<10||whatsapp.length>15)return json({error:"Confira nome, e-mail, senha (8 a 128 caracteres) e WhatsApp com DDD."},400);
 if(!await rateLimit(env,request,"register",email))return json({error:"Muitas tentativas. Aguarde 15 minutos."},429,{"Retry-After":"900"});
 const id=crypto.randomUUID(),passwordHash=await hashPassword(password);
 try{await env.DB.batch([env.DB.prepare("INSERT INTO sellers(id,display_name,whatsapp,status) VALUES(?,?,?,'pending')").bind(id,name,whatsapp),env.DB.prepare("INSERT INTO accounts(id,email,password_hash,role) VALUES(?,?,?,'seller')").bind(id,email,passwordHash),env.DB.prepare("INSERT INTO seller_profiles(seller_id) VALUES(?)").bind(id)])}catch{return json({error:"Não foi possível criar a conta. Verifique os dados ou tente novamente."},409)}
 const token=await createSession(env,id);
 return json({account:{id,email,displayName:name,role:"seller",sellerStatus:"pending"},message:"Conta criada. O perfil de vendedor precisa ser ativado antes de publicar."},201,{"Set-Cookie":sessionCookie(token)});
};
export const onRequest:PagesFunction<AuthEnv>=({request})=>request.method==="OPTIONS"?new Response(null,{status:204,headers:{Allow:"POST, OPTIONS"}}):methodNotAllowed("POST, OPTIONS");
