(()=>{
const [code,info,samples]=demoData,id=location.pathname.split('/')[1],dt=sessionData
if(!document.createElement("canvas").getContext("webgl")){location.replace("/?media="+id+"&gpu=0");return}
dt.gm[0].gid=id;dt.geu='game-api/'+code+'/';let count=0
function api(url,body){
 let d=null
 if(/verifySession/i.test(url))d=dt
 else if(/GameInfo/i.test(url))d=info
 else if(/GameRule/i.test(url))d={rtp:{Default:{min:0,max:0}},ows:{itare:false,tart:0,igare:false,gart:0},jws:null}
 else if(/GameName/i.test(url))d={[id]:document.title}
 else if(/Resources|History/i.test(url))d=[]
 else if(/Spin|Play/i.test(url)){
 const p=new URLSearchParams(body),s=JSON.parse(JSON.stringify(info.ls.si)),a=samples[count++%samples.length]
 if(a){s.rl=a;if(s.orl)s.orl=a}
 s.cs=Number(p.get('cs'))||s.cs;s.ml=Number(p.get('ml'))||s.ml;s.sid=s.psid=String(Date.now())+'00000';s.tb=s.tbb=+(s.cs*s.ml*info.mxl||0).toFixed(2)
 s.blb=10000;s.blab=s.bl=10000-s.tb;s.np=-s.tb;s.aw=s.tw=s.ctw=0
 if(code==='chicky-run')Object.assign(s,{arr:[2,0,0,0,0,0,0,0,0,0],st:2,nst:1})
 d={si:s}
 }
 window.lastAPI=url.split('?')[0].split('/').slice(-2).join('/')
 return JSON.stringify({dt:d,err:null})
}
const match=u=>/\/(web-api|game-api)\//.test(u),x=XMLHttpRequest.prototype,o=x.open,f=window.fetch
x.open=function(m,u,...args){
 if(!match(u))return o.call(this,m,u,...args)
 const b=URL.createObjectURL(new Blob([api(u)],{type:'application/json'}))
 this.addEventListener('loadend',()=>URL.revokeObjectURL(b),{once:true})
 return o.call(this,'GET',b,true)
}
window.fetch=function(u,i){let path=u.url||String(u);return match(path)?Promise.resolve(new Response(api(path,i?.body),{headers:{'Content-Type':'application/json'}})):f.call(window,u,i).then(r=>{if(!path.includes(".js")||path.includes(".json"))return r;let t=new Response(r.body,{headers:{"content-type":"application/javascript"}});Object.defineProperty(t,"url",{value:r.url});return t})}
window.io=()=>({emit(){},on(){}})
window.addEventListener('DOMContentLoaded',()=>{
 const nav=document.createElement('div')
 nav.style='position:fixed;z-index:2147483647;top:env(safe-area-inset-top,0px);left:4px;display:flex;gap:8px;align-items:center;color:#fff;background:#131122b8;font:12px sans-serif;padding:8px;border-radius:14px'
 nav.innerHTML='<a style="color:white;text-decoration:none" href="/">‹ 大厅</a><a style="color:#ffe296;text-decoration:none" href="/?media='+id+'">音画</a><span></span>'
 document.body.append(nav)
 let t=performance.now(),n=0
 function tick(b){n++;if(b-t>950){nav.lastChild.textContent=Math.round(1000*n/(b-t))+' fps';n=0;t=b}requestAnimationFrame(tick)}requestAnimationFrame(tick)
})
})()
