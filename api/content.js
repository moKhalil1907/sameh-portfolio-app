const store=require('../lib/store'),auth=require('../lib/auth'),{body,json}=require('../lib/http');
module.exports=async(req,res)=>{
  try{
    if(req.method==='GET')return json(res,200,await store.getContent());
    if(req.method==='PUT'){if(!await auth.isAdmin(req))return json(res,401,{error:'unauthorized'});
      const c=await body(req);if(!c||!c.profile||!Array.isArray(c.workplaces))return json(res,400,{error:'invalid content'});
      await store.saveContent(c);return json(res,200,{ok:true});}
    return json(res,405,{error:'method'});
  }catch(e){console.error(e);return json(res,500,{error:String(e.message||e)});}
};
