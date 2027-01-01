const crypto=require('crypto');
const store=require('./store');
const hash=(pw,salt)=>crypto.scryptSync(pw,salt,64).toString('hex');
function secret(auth){return process.env.SESSION_SECRET||(auth&&auth.sessionSecret)||'dev-only-secret';}
function sign(auth){const exp=Date.now()+7*24*3600*1000;const body=Buffer.from(JSON.stringify({exp})).toString('base64url');
  const sig=crypto.createHmac('sha256',secret(auth)).update(body).digest('base64url');return body+'.'+sig;}
async function isAdmin(req){
  const cookie=(req.headers&&req.headers.cookie)||'';
  const m=cookie.match(/(?:^|;\s*)sameh_admin=([^;]+)/);if(!m)return false;
  const auth=await store.getAuth();if(!auth)return false;
  const [body,sig]=decodeURIComponent(m[1]).split('.');if(!body||!sig)return false;
  const expect=crypto.createHmac('sha256',secret(auth)).update(body).digest('base64url');
  if(sig.length!==expect.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(expect)))return false;
  try{return JSON.parse(Buffer.from(body,'base64url').toString()).exp>Date.now();}catch{return false;}
}
function setCookie(res,auth){res.setHeader('Set-Cookie',`sameh_admin=${encodeURIComponent(sign(auth))}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7*24*3600}${process.env.VERCEL?'; Secure':''}`);}
module.exports={hash,isAdmin,setCookie,
  clearCookie:res=>res.setHeader('Set-Cookie','sameh_admin=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0')};
