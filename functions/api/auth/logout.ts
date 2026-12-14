import { type AuthEnv, json, revokeSession, sessionCookie, validMutationRequest } from "../../_shared/auth";
export const onRequestPost:PagesFunction<AuthEnv>=async({request,env})=>{
 if(!validMutationRequest(request))return json({error:"Origem não permitida."},403);
 await revokeSession(env,request);return json({ok:true},200,{"Set-Cookie":sessionCookie("",0)});
};