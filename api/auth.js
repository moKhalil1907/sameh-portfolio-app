const crypto=require('crypto');
const store=require('../lib/store'),auth=require('../lib/auth'),{body,json}=require('../lib/http');
module.exports=async(req,res)=>{
  try{
    const existing=await store.getAuth();
    if(req.method==='GET')return json(res,200,{setup:!existing,loggedIn:await auth.isAdmin(req)});
    if(req.method!=='POST')return json(res,405,{error:'method'});
    const {action,password}=await body(req);
    if(action==='logout'){auth.clearCookie(res);return json(res,200,{ok:true});}
    if(!password||String(password).length<8)return json(res,400,{error:'كلمة السر لازم تكون 8 حروف على الأقل'});
    if(action==='setup'){
      if(existing)return json(res,409,{error:'كلمة السر اتعملت قبل كده، سجل دخول'});
      const salt=crypto.randomBytes(16).toString('hex');
      const rec={salt,hash:auth.hash(String(password),salt),sessionSecret:crypto.randomBytes(32).toString('hex'),createdAt:new Date().toISOString()};
      await store.saveAuth(rec);auth.setCookie(res,rec);return json(res,200,{ok:true});
    }
    if(action==='login'){
      if(!existing)return json(res,409,{error:'لسه ما اتعملتش كلمة سر'});
      const h=auth.hash(String(password),existing.salt);
      if(h.length!==existing.hash.length||!crypto.timingSafeEqual(Buffer.from(h),Buffer.from(existing.hash)))
        return json(res,401,{error:'كلمة السر غلط'});
      auth.setCookie(res,existing);return json(res,200,{ok:true});
    }
    return json(res,400,{error:'action'});
  }catch(e){console.error(e);return json(res,500,{error:String(e.message||e)});}
};
