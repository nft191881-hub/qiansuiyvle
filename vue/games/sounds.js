// Local previews only. Original open-source game effects (see NOTICE.txt).
// No vendor page is embedded here and no media is extracted from it.
export function localEffects(id){
 const Context=window.AudioContext||window.webkitAudioContext;
 const clips=new Map(), playing=new Set();
 let context, enabled=false, disposed=false, generation=0;
 function stop(){
   generation++;
   for(const node of playing){try{node.stop()}catch{}}
   playing.clear();
 }
 function set(on){
   enabled=on;
   if(!on){stop();return}
   context??=new Context();
   context.resume().catch(()=>{});
   if(id===7&&!clips.size){
     for(const name of ['click','lightning','spin','win','lose']){
       const url=new URL('./audio/'+name+'.mp3',import.meta.url);
       clips.set(name,fetch(url).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer()})
        .then(bytes=>context.decodeAudioData(bytes)).catch(()=>null));
     }
   }
 }
 function track(source,level){
   const gain=context.createGain();
   gain.gain.value=level;source.connect(gain).connect(context.destination);
   playing.add(source);
   source.onended=()=>{playing.delete(source);gain.disconnect()};
 }
 function note(hz,len,wave,volume,delay=0){
   const o=context.createOscillator();o.type=wave;o.frequency.value=hz;
   track(o,volume);const t=context.currentTime+delay;o.start(t);o.stop(t+len);
 }
 async function play(name){
   if(disposed||!enabled||document.hidden)return;
   if(context.state==='suspended')context.resume().catch(()=>{});
   if(name!=='click')stop();
   if(id===6){
     if(name==='spin')note(220,.05,'square',.05);
     else if(name==='lose')note(180,.12,'sawtooth',.05);
     else if(name==='feature')[440,660,880].forEach((f,i)=>note(f,i===2?.2:.1,'sawtooth',.08,i/10));
     else if(name==='win'){note(660,.15,'triangle',.1);note(880,.15,'triangle',.1,.12)}
     else note(523,.12,'triangle',.08);
     return;
   }
   const current=generation,buf=await clips.get(name);
   if(disposed||!enabled||document.hidden||current!==generation)return;
   if(!buf){note(name==='win'?740:330,.12,'sine',.05);return}
   const source=context.createBufferSource();source.buffer=buf;
   track(source,.42);source.start();
 }
 const hide=()=>{if(document.hidden)stop()};
 document.addEventListener('visibilitychange',hide);
 return {set,play,close(){disposed=true;stop();clips.clear();document.removeEventListener('visibilitychange',hide);context?.close().catch(()=>{})}};
}
