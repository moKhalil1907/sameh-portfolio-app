module.exports=async(req,res)=>{
  try{
    const name=String((req.query&&req.query.name)||'');
    if(!/^[a-zA-Z0-9._-]+$/.test(name)||name.includes('..'))return res.status(400).end('Bad name');
    if(!process.env.BLOB_READ_WRITE_TOKEN)return res.status(404).end('Not found');
    const {get}=await import('@vercel/blob');
    const r=await get('uploads/'+name,{access:'private'});
    if(!r||!r.stream)return res.status(404).end('Not found');
    const buf=Buffer.from(await new Response(r.stream).arrayBuffer());
    res.setHeader('Content-Type',(r.blob&&r.blob.contentType)||'application/octet-stream');
    res.setHeader('Cache-Control','public, max-age=31536000, immutable');
    return res.status(200).end(buf);
  }catch(e){return res.status(500).end('Error');}
};
