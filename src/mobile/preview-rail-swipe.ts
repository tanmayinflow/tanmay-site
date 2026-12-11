type RailPosition = { progress:number; distance:number };

/** Horizontal gestures share the page rail's progress. Vertical panning and
 * pinch zoom stay browser-owned; ordinary flow rails use native overflow.
 *
 * A finger is read through touch events. iOS Safari keeps panning the page
 * under a sideways finger unless its first touchmove is cancelled, and it ends
 * pointer events as soon as that pan starts. The page then moved the
 * scroll-linked row by the finger's vertical wobble. Mouse and pen keep the
 * pointer path. */
export function bindPreviewRailSwipe(surface:HTMLElement, read:()=>RailPosition|null, write:(progress:number)=>void) {
 let drag:{id:number;x:number;y:number;progress:number;horizontal:boolean}|null=null;
 let suppressClick=false,frame=0,pending:number|undefined,glide=0;
 let samples:{t:number;x:number}[]=[];
 const flush=()=>{frame=0;if(pending!==undefined){write(pending);pending=undefined;}};
 const stopGlide=()=>{cancelAnimationFrame(glide);glide=0;};
 const begin=(id:number,x:number,y:number)=>{
  stopGlide();
  if(surface.closest('.preview-editor-active'))return;
  const position=read();if(!position||position.distance<=0)return;
  drag={id,x,y,progress:position.progress,horizontal:false};
  suppressClick=false;samples=[];
 };
 /** True once the gesture is horizontal and this rail owns it. */
 const advance=(x:number,y:number,slop:number)=>{
  if(!drag)return false;
  if(!drag.horizontal){
   const dx=x-drag.x,dy=y-drag.y;
   if(Math.max(Math.abs(dx),Math.abs(dy))<slop)return false;
   if(Math.abs(dx)<=Math.abs(dy)*1.2){drag=null;return false;}
   // Start from where the finger is now, so the row does not jump by the slop.
   drag.horizontal=true;drag.x=x;
  }
  const position=read();if(!position){drag=null;return false;}
  suppressClick=true;
  pending=Math.max(0,Math.min(position.distance,drag.progress-(x-drag.x)));
  const now=performance.now();samples.push({t:now,x});
  while(samples.length>2&&now-samples[0].t>100)samples.shift();
  if(!frame)frame=requestAnimationFrame(flush);
  return true;
 };
 const settle=()=>{cancelAnimationFrame(frame);flush();drag=null;};
 /** Carry the row on after a flick, the way a native scroller does. */
 const coast=()=>{
  const first=samples[0],last=samples[samples.length-1];
  if(!first||!last||last.t-first.t<16||performance.now()-last.t>60)return;
  let velocity=(first.x-last.x)/(last.t-first.t),then=performance.now();
  if(Math.abs(velocity)<.25)return;
  const step=(now:number)=>{
   glide=0;
   const position=read();if(!position)return;
   const dt=Math.min(48,now-then);then=now;
   const next=Math.max(0,Math.min(position.distance,position.progress+velocity*dt));
   velocity*=Math.exp(-dt/325);
   write(next);
   if(Math.abs(velocity)>.02&&next>0&&next<position.distance)glide=requestAnimationFrame(step);
  };
  glide=requestAnimationFrame(step);
 };

 const touchStart=(event:TouchEvent)=>{
  if(event.touches.length!==1){drag=null;stopGlide();return;}
  const touch=event.touches[0];begin(touch.identifier,touch.clientX,touch.clientY);
 };
 const touchMove=(event:TouchEvent)=>{
  if(!drag)return;
  if(event.touches.length!==1){settle();return;}
  const touch=Array.from(event.touches).find(item=>item.identifier===drag!.id);
  if(!touch){settle();return;}
  // The browser already pans the page: leave the whole gesture to it.
  if(!event.cancelable){if(drag.horizontal)settle();else drag=null;return;}
  if(advance(touch.clientX,touch.clientY,1))event.preventDefault();
 };
 const touchEnd=(event:TouchEvent)=>{
  if(!drag||Array.from(event.touches).some(item=>item.identifier===drag!.id))return;
  const moved=drag.horizontal,lifted=event.type==='touchend';
  settle();if(moved&&lifted)coast();
 };

 const down=(event:PointerEvent)=>{
  if(event.pointerType==='touch'||!event.isPrimary||event.button!==0)return;
  begin(event.pointerId,event.clientX,event.clientY);
 };
 const move=(event:PointerEvent)=>{
  if(event.pointerType==='touch'||!drag||drag.id!==event.pointerId)return;
  const owned=drag.horizontal;
  if(!advance(event.clientX,event.clientY,8))return;
  if(!owned)surface.setPointerCapture(event.pointerId);
  event.preventDefault();
 };
 const end=(event:PointerEvent)=>{
  if(event.pointerType==='touch'||drag?.id!==event.pointerId)return;
  settle();
  if(surface.hasPointerCapture(event.pointerId))surface.releasePointerCapture(event.pointerId);
 };
 const click=(event:MouseEvent)=>{if(suppressClick){event.preventDefault();event.stopPropagation();suppressClick=false;}};
 // A horizontal gesture owns only the row. The document is never moved in
 // response to it, so a native vertical pan cannot fight this writer.
 const blur=()=>{drag=null;pending=undefined;cancelAnimationFrame(frame);frame=0;stopGlide();};
 // A new touch anywhere, or a wheel, takes over from a coasting row.
 const interrupt=()=>stopGlide();
 surface.addEventListener('touchstart',touchStart,{passive:true});
 surface.addEventListener('touchmove',touchMove,{passive:false});
 surface.addEventListener('touchend',touchEnd);surface.addEventListener('touchcancel',touchEnd);
 document.addEventListener('touchstart',interrupt,{passive:true,capture:true});window.addEventListener('wheel',interrupt,{passive:true});
 surface.addEventListener('pointerdown',down);document.addEventListener('pointermove',move);
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);window.addEventListener('blur',blur);
 surface.addEventListener('click',click,true);
 return()=>{
  blur();
  surface.removeEventListener('touchstart',touchStart);surface.removeEventListener('touchmove',touchMove);
  surface.removeEventListener('touchend',touchEnd);surface.removeEventListener('touchcancel',touchEnd);
  document.removeEventListener('touchstart',interrupt,true);window.removeEventListener('wheel',interrupt);
  surface.removeEventListener('pointerdown',down);document.removeEventListener('pointermove',move);
  document.removeEventListener('pointerup',end);document.removeEventListener('pointercancel',end);window.removeEventListener('blur',blur);
  surface.removeEventListener('click',click,true);
 };
}
