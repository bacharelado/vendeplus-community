import { type AuthEnv, currentAccount, json } from "../../_shared/auth";
export const onRequestGet:PagesFunction<AuthEnv>=async({request,env})=>{
 const a=await currentAccount(env,request);if(!a)return json({account:null});
 return json({account:{id:a.id,email:a.email,displayName:a.display_name,role:a.role,sellerStatus:a.seller_status}});
};