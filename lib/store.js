const fs=require('fs'),path=require('path');
const seed=require('./seed');
const useBlob=()=>!!process.env.BLOB_READ_WRITE_TOKEN;
const localFile=n=>path.join(process.cwd(),'data',n);
async function blob(){return import('@vercel/blob');}
async function readJSON(name,fallback){
  if(useBlob()){
    try{const {get}=await blob();const r=await get('sameh/'+name,{access:'private',useCache:false});
      if(!r||!r.stream)return structuredClone(fallback);
      const text=await new Response(r.stream).text();return JSON.parse(text);
    }catch(e){if(e&&(e.name==='BlobNotFoundError'||/not found/i.test(e.message||'')))return structuredClone(fallback);throw e;}
  }
  try{return JSON.parse(fs.readFileSync(localFile(name),'utf8'));}catch{return structuredClone(fallback);}
}
async function writeJSON(name,value){
  if(useBlob()){const {put}=await blob();await put('sameh/'+name,JSON.stringify(value),{access:'private',allowOverwrite:true,contentType:'application/json',cacheControlMaxAge:0});return;}
  fs.mkdirSync(path.dirname(localFile(name)),{recursive:true});fs.writeFileSync(localFile(name),JSON.stringify(value,null,2));
}
async function uploadFile(filename,buffer,contentType){
  const safe=Date.now()+'-'+filename.replace(/[^a-zA-Z0-9._-]/g,'_');
  if(useBlob()){const {put}=await blob();await put('uploads/'+safe,buffer,{access:'private',contentType});return '/api/file?name='+encodeURIComponent(safe);}
  const dir=path.join(process.cwd(),'public','uploads');fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,safe),buffer);return '/uploads/'+safe;
}
module.exports={
  getContent:()=>readJSON('content.json',seed),
  saveContent:c=>writeJSON('content.json',c),
  getAuth:()=>readJSON('auth.json',null),
  saveAuth:a=>writeJSON('auth.json',a),
  uploadFile,useBlob
};
