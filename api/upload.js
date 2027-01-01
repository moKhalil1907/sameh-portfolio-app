const store=require('../lib/store'),auth=require('../lib/auth'),{body,json}=require('../lib/http');
module.exports=async(req,res)=>{
  try{
    if(req.method!=='POST')return json(res,405,{error:'method'});
    if(!await auth.isAdmin(req))return json(res,401,{error:'unauthorized'});
    const {filename,contentType,dataBase64}=await body(req);
    if(!filename||!dataBase64)return json(res,400,{error:'file required'});
    const buf=Buffer.from(dataBase64,'base64');
    if(buf.length>3.5*1024*1024)return json(res,413,{error:'الملف أكبر من 3.5MB، صغّره وحاول تاني'});
    const url=await store.uploadFile(filename,buf,contentType||'application/octet-stream');
    return json(res,200,{ok:true,url});
  }catch(e){console.error(e);return json(res,500,{error:String(e.message||e)});}
};
