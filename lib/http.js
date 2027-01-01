async function body(req){if(req.body&&typeof req.body==='object')return req.body;
  if(typeof req.body==='string')return JSON.parse(req.body||'{}');
  const chunks=[];for await(const c of req)chunks.push(c);
  const t=Buffer.concat(chunks).toString();return t?JSON.parse(t):{};}
function json(res,code,obj){res.statusCode=code;res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(obj));}
module.exports={body,json};
