import { type AuthEnv, currentAccount, json, methodNotAllowed } from "../../_shared/auth";
export const onRequestGet:PagesFunction<AuthEnv>=async({request,env})=>{
 const a=await currentAccount(env,request);if(!a)return json({account:null});
 return json({account:{id:a.id,email:a.email,displayName:a.display_name,role:a.role,sellerStatus:a.seller_status}});
};
export const onRequest:PagesFunction<AuthEnv>=({request})=>request.method==="HEAD"?new Response(null,{status:204,headers:{Allow:"GET, HEAD"}}):methodNotAllowed("GET, HEAD");
