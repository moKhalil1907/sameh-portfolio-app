// Local development server only (Vercel uses /api functions + /public automatically).
const http=require('http'),fs=require('fs'),path=require('path');
const routes={'/api/content':require('./api/content'),'/api/auth':require('./api/auth'),'/api/upload':require('./api/upload')};
const types={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4','.pdf':'application/pdf','.js':'text/javascript','.css':'text/css'};
http.createServer(async(req,res)=>{
  const url=new URL(req.url,'http://x');
  if(routes[url.pathname])return routes[url.pathname](req,res);
  let file=url.pathname==='/'?'index.html':url.pathname==='/admin'?'admin.html':url.pathname.slice(1);
  const full=path.join(process.cwd(),'public',file);
  if(!full.startsWith(path.join(process.cwd(),'public'))||!fs.existsSync(full)||fs.statSync(full).isDirectory()){
    res.statusCode=404;return res.end('Not found');}
  res.setHeader('Content-Type',types[path.extname(full)]||'application/octet-stream');
  fs.createReadStream(full).pipe(res);
}).listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
