const http=require('node:http'),path=require('node:path'),fs=require('node:fs')
const root=path.join(__dirname,'public'),key=process.env.TEST_KEY
if(!key)throw Error('Missing key')
http.createServer((req,res)=>{
 const end=(n,b='')=>{res.statusCode=n;res.end(b)}
 res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('Referrer-Policy','no-referrer')
 if(req.url==='/health')return end(200,'ok')
 if(req.url==='/enter'&&req.method==='POST'){
 let data='';req.on('data',b=>{if(data.length<200)data+=b});req.on('end',()=>{
 if(data!==key)return end(403)
 res.setHeader('Set-Cookie','ht28='+key+'; Max-Age=604800; HttpOnly; Secure; SameSite=Lax; Path=/')
 end(200,'ok')});return}
 if(!(req.headers.cookie||'').split(/; */).includes('ht28='+key)){
 res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','text/html;charset=utf-8')
 return end(200,`<meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#100e20;color:#ffd276;text-align:center;padding:16vh 6%;font:17px system-ui"><h2>浩天 · 私人测试厅</h2><p id="msg">请打开完整测试链接</p><script>if(location.hash.length>1){msg.textContent="正在打开 28 款游戏…";fetch('/enter',{method:'POST',body:location.hash.slice(1)}).then(r=>{if(r.ok)location.replace('/?lobby');else msg.textContent="链接无效，请重新打开完整链接"}).catch(()=>msg.textContent="连接失败，请刷新重试")}</script>`)
 }
 if(!['HEAD','GET'].includes(req.method))return end(405)
 let p;try{p=decodeURIComponent(new URL(req.url,'https://local').pathname)}catch{return end(400)}
 if(p==='/135/index.html') {
   const target=new URL(req.url,'https://local')
   if(target.searchParams.get('l')!=='en'){
     target.searchParams.set('l','en')
     res.setHeader('Location',target.pathname+target.search)
     return end(302)
   }
 }
 const file=path.resolve(root,'.'+p+(p.endsWith('/')?'index.html':''))
 if(!file.startsWith(root+'/')||file.includes('\0'))return end(404)
 const textAsset=/\.(html|js|json|css)$/.test(file)
 if(textAsset)res.setHeader('Vary','Accept-Encoding')
 const gzipAccepted=(req.headers['accept-encoding']||'').split(',').some(item=>{
   const [encoding,quality]=item.trim().split(/\s*;\s*/)
   return encoding==='gzip' && (!quality || Number(quality.replace('q=',''))>0)
 })
 const useGzip=textAsset && !req.headers.range && gzipAccepted && fs.existsSync(file+'.gz')
 const representation=useGzip ? file+'.gz' : file
 fs.stat(representation,(err,st)=>{
 if(err||!st.isFile())return end(404)
 if(useGzip)res.setHeader('Content-Encoding','gzip')
 const type=path.extname(file).slice(1)
 res.setHeader('Content-Type',({css:'text/css',html:'text/html;charset=utf-8',jpg:'image/jpeg',png:'image/png',js:'application/javascript',json:'application/json',mp3:'audio/mpeg',webp:'image/webp',ogg:'audio/ogg',ico:'image/x-icon',txt:'text/plain'})[type]||'application/octet-stream')
 res.setHeader('Cache-Control',type==='html'?'private,no-cache':'private,max-age=604800')
 res.setHeader('Service-Worker-Allowed','/')
 let start=0,stop=st.size-1
 res.setHeader('Accept-Ranges','bytes')
 const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
 if(m){start=Number(m[1]);if(m[2])stop=Math.min(stop,Number(m[2]));if(start>stop)return end(416);res.statusCode=206;res.setHeader('Content-Range','bytes '+start+'-'+stop+'/'+st.size)}
 res.setHeader('Content-Length',stop-start+1)
 if(req.method==='HEAD'||!st.size)return res.end()
 const src=fs.createReadStream(representation,{start,end:stop});src.on('error',()=>res.destroy());res.on('close',()=>src.destroy());src.pipe(res)
 })
}).listen(process.env.PORT||10000,'0.0.0.0')
