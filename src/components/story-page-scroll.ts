import './story-page-scroll.css';
import { createScrollLayoutScheduler } from '../mobile/scroll-layout-scheduler';

type Options = { mobile:boolean; viewport?:()=>{top:number;height:number;bottom:number}|undefined; onRead?:(index:number)=>void; onLayout?:(flow:boolean)=>void };

/** The browser pins the complete page natively. Scroll frames update only the
 * reader and active photograph, never compensate the page's position in JS. */
export function attachStoryPageScroll(host:HTMLElement, reader:HTMLElement, runway:HTMLElement, options:Options) {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const stages=Array.from(reader.querySelectorAll<HTMLElement>('[data-story-phase]'));
  const gallery=options.mobile?host.querySelector<HTMLElement>('.m-story-media'):null;
  const savedReaderHeight=host.style.getPropertyValue('--story-reader-height');
  const savedGalleryHeight=gallery?.style.height||'';
  const restoreSlots=()=>{
    if(savedReaderHeight)host.style.setProperty('--story-reader-height',savedReaderHeight);else host.style.removeProperty('--story-reader-height');
    if(gallery)gallery.style.height=savedGalleryHeight;
  };
  const candidate=host.closest<HTMLElement>('#root');
  const page=candidate?.parentElement===document.body?candidate:null;
  const spacer=document.createElement('div');
  spacer.dataset.storyPageSpacer='true';spacer.setAttribute('aria-hidden','true');
  spacer.style.cssText='height:0;min-height:0;margin:0;padding:0;border:0;pointer-events:none;overflow-anchor:none';
  // An owned sibling extends the body's content box by exactly the reader travel.
  // React-owned children stay in place; header, main and footer share one native pin.
  const savedPin=page?.style.getPropertyValue('--story-page-pin')||'';
  const savedPriority=page?.style.getPropertyPriority('--story-page-pin')||'';
  const savedRootMarker=page?.getAttribute('data-story-page-root');
  let live=true,frame=0,hashFrame=0,flow:boolean|undefined,escaped=false,travel=0,active=0,capacityFailure='',start=0;
  const attachPage=()=>{
    if(!page)return;
    page.after(spacer);page.dataset.storyPageRoot='true';runway.dataset.storyPage='true';
  };
  const restorePage=()=>{
    spacer.remove();delete runway.dataset.storyPage;
    if(savedPin)page?.style.setProperty('--story-page-pin',savedPin,savedPriority);else page?.style.removeProperty('--story-page-pin');
    if(savedRootMarker!=null)page?.setAttribute('data-story-page-root',savedRootMarker);else page?.removeAttribute('data-story-page-root');
  };
  const viewport=()=>options.viewport?.()||{top:visualViewport?.offsetTop||0,height:options.mobile?(visualViewport?.height||innerHeight):innerHeight};
  const pinTop=()=>{
    const header=document.querySelector<HTMLElement>(options.mobile?'.m-header':'.topbar');
    const rect=header?.getBoundingClientRect(),fixed=header&&['fixed','sticky'].includes(getComputedStyle(header).position);
    return Math.max(viewport().top+16,fixed&&rect&&rect.bottom>0?rect.bottom+(options.mobile?12:24):0);
  };
  const lowerEdge=()=>{
    const stable=options.viewport?.();if(stable)return stable.bottom;
    const v=viewport(),dock=options.mobile?document.querySelector<HTMLElement>('.m-dock')?.getBoundingClientRect():null;
    return dock&&dock.height>0?Math.min(v.top+v.height-12,dock.top-12):v.top+v.height-16;
  };
  const blocked=()=>!!document.querySelector('dialog[open],.mmenu:not([hidden]),.m-menu[data-open=true]');
  const read=()=>{
    const boundary=flow?pinTop()+viewport().height*.28:reader.getBoundingClientRect().top+reader.clientHeight*.34;
    let next=0;stages.forEach((stage,index)=>{if(stage.getBoundingClientRect().top<=boundary)next=index;});
    active=next;options.onRead?.(next);
    const first=stages[0]?.getBoundingClientRect(),last=stages[stages.length-1]?.getBoundingClientRect();
    const progress=flow&&first&&last?(boundary-first.top)/Math.max(1,last.top-first.top):reader.scrollTop/Math.max(1,travel);
    host.style.setProperty('--story-progress',String(Math.max(0,Math.min(1,progress))));
  };
  const setLayout=(next:boolean)=>{
    const previous=flow,stage=stages[active],visible=host.getBoundingClientRect().bottom>pinTop()&&host.getBoundingClientRect().top<lowerEdge();
    const before=stage?.getBoundingClientRect().top;
    flow=next;host.dataset.storyLayout=next?'flow':'scroll';if(!options.mobile)host.dataset.layout=next?'flow':'reader';options.onLayout?.(next);
    if(next){
      restorePage();delete runway.dataset.storySticky;
      runway.style.removeProperty('--story-height');runway.style.removeProperty('--story-travel');
      host.dataset.pageScroll='flow';
      if(previous===false&&visible&&stage&&before!==undefined){const shift=stage.getBoundingClientRect().top-before;if(Math.abs(shift)>.5)scrollTo({top:Math.max(0,scrollY+shift),behavior:'instant'});}
    }else attachPage();
  };
  const paint=()=>{
    frame=0;if(!live||!host.isConnected)return;
    if(flow){read();return;}
    const distance=scrollY-start;
    host.dataset.pageScroll=distance<0?'before':distance>travel?'after':'active';
    reader.scrollTop=Math.max(0,Math.min(travel,distance));read();
  };
  const queue=()=>{if(live&&!frame)frame=requestAnimationFrame(paint);};
  const configure=()=>{
    if(!live)return;
    const font=parseFloat(getComputedStyle(document.documentElement).fontSize),scale=visualViewport?.scale||1;
    const dimensions=[innerWidth,viewport().top,viewport().height,lowerEdge(),font,scale].join(':');
    const short=options.mobile?viewport().height<500:innerHeight<=620;
    const nextFlow=!page||escaped||reduced.matches||short||font>20||scale>1.01||capacityFailure===dimensions;
    const previous=flow;
    if(nextFlow!==flow)setLayout(nextFlow);
    if(nextFlow){queue();return;}
    // Fit the original reader and uncropped photo into the actual visible space,
    // including the contact dock and safe area, before falling back to a list.
    if(gallery){
      restoreSlots();
      const available=lowerEdge()-pinTop()-2;
      const excess=host.getBoundingClientRect().height-available;
      if(excess>0){
        const photoHeight=gallery.getBoundingClientRect().height;
        const trim=Math.min(excess,Math.max(0,photoHeight-130));
        gallery.style.height=(photoHeight-trim)+'px';
        if(excess>trim)host.style.setProperty('--story-reader-height',Math.max(160,reader.clientHeight-(excess-trim))+'px');
      }
    }
    runway.style.setProperty('--story-pin-top',pinTop()+'px');
    // Relative geometry is independent of both scrolling and the native sticky offset.
    start=runway.getBoundingClientRect().top-page!.getBoundingClientRect().top-pinTop();
    travel=Math.max(0,reader.scrollHeight-reader.clientHeight);
    if(travel<2||host.getBoundingClientRect().height+pinTop()>lowerEdge()+1){capacityFailure=dimensions;setLayout(true);queue();return;}
    spacer.style.height=travel+'px';
    page!.style.setProperty('--story-page-pin',-start+'px');
    runway.style.setProperty('--story-height',host.getBoundingClientRect().height+'px');
    runway.style.setProperty('--story-travel',travel+'px');runway.dataset.storySticky='true';
    if(previous===true&&host.getBoundingClientRect().top<lowerEdge()&&host.getBoundingClientRect().bottom>pinTop()){
      scrollTo({top:Math.max(0,start+Math.min(travel,stages[active]?.offsetTop||0)),behavior:'instant'});
    }
    queue();
  };
  const choose=(event:Event)=>{
    const index=(event as CustomEvent<number>).detail,stage=stages[index];if(!stage)return;
    if(flow)stage.scrollIntoView({block:'start',behavior:'instant'});
    else scrollTo({top:Math.max(0,start+Math.min(travel,stage.offsetTop)),behavior:reduced.matches?'instant':'smooth'});
    queue();
  };
  const onKey=(event:KeyboardEvent)=>{
    if(event.defaultPrevented||blocked()||flow||host.dataset.pageScroll!=='active')return;
    if(event.key==='Escape'){escaped=true;host.dataset.storyExit='escape';configure();return;}
    if(event.altKey||event.ctrlKey||event.metaKey||!(event.target instanceof Element)||!reader.contains(event.target)||event.target.closest('a,button,input,textarea,select,[contenteditable=true]'))return;
    const delta=event.key==='ArrowDown'?40:event.key==='ArrowUp'?-40:event.key==='PageDown'||event.key===' '&&!event.shiftKey?reader.clientHeight*.8:event.key==='PageUp'||event.key===' '&&event.shiftKey?-reader.clientHeight*.8:0;
    if(delta){event.preventDefault();scrollBy({top:delta,behavior:'instant'});}
  };
  const scrollToHash=()=>{
    hashFrame=0;if(!live||flow||!page||!location.hash||location.hash.startsWith('#/'))return;
    let target:HTMLElement|null=null;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{return;}
    if(!target||!page.contains(target)&&target!==page)return;
    const phase=target.closest<HTMLElement>('[data-story-phase]');
    if(phase&&reader.contains(phase)){choose(new CustomEvent('tanmay:story-phase',{detail:stages.indexOf(phase)}));return;}
    const natural=target.getBoundingClientRect().top-page.getBoundingClientRect().top;
    const after=natural>=start+pinTop()+host.getBoundingClientRect().height;
    scrollTo({top:Math.max(0,natural+(after?travel:0)-(parseFloat(getComputedStyle(target).scrollMarginTop)||0)),behavior:'instant'});queue();
  };
  const onHash=()=>{cancelAnimationFrame(hashFrame);hashFrame=requestAnimationFrame(scrollToHash);};
  const onAnchor=(event:MouseEvent)=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.target instanceof Element?event.target.closest<HTMLAnchorElement>('a[href]'):null;
    if(!link||link.hasAttribute('download')||link.target&&link.target.toLowerCase()!=='_self')return;
    if(link.hash&&link.origin===location.origin&&link.pathname===location.pathname)onHash();
  };
  const onScroll=()=>{if(!blocked())queue();};
  const layout=createScrollLayoutScheduler(configure),queueLayout=layout.request;
  const viewportKey=()=>[innerWidth,innerHeight,visualViewport?.offsetTop||0,visualViewport?.height||innerHeight,visualViewport?.scale||1].join(':');
  let lastViewport=viewportKey();
  const onViewport=()=>{const next=viewportKey();if(next===lastViewport)return;lastViewport=next;queueLayout();};
  // A capacity failure prevents observer feedback loops, but must not outlive
  // the font/image load or page restoration that invalidated that measurement.
  const settled=()=>{if(live){capacityFailure='';queueLayout();}};
  const resize=new ResizeObserver(queueLayout);if(page)resize.observe(page);resize.observe(host);resize.observe(reader);stages.forEach(stage=>resize.observe(stage));
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onViewport,{passive:true});
  visualViewport?.addEventListener('resize',onViewport);visualViewport?.addEventListener('scroll',onViewport);reduced.addEventListener('change',configure);
  window.addEventListener('hashchange',onHash);document.addEventListener('click',onAnchor);
  window.addEventListener('keydown',onKey);host.addEventListener('tanmay:story-phase',choose);reader.addEventListener('scroll',read,{passive:true});
  window.addEventListener('load',settled);window.addEventListener('pageshow',settled);
  document.fonts.addEventListener('loadingdone',settled);
  // Direct links below the timeline need its full travel even without a hashchange.
  const initialHash=location.hash;
  document.fonts.ready.then(()=>{
    if(!live)return;
    settled();
    if(initialHash && initialHash===location.hash)onHash();
  });
  configure();
  return()=>{
    live=false;layout.dispose();cancelAnimationFrame(frame);cancelAnimationFrame(hashFrame);resize.disconnect();
    window.removeEventListener('load',settled);window.removeEventListener('pageshow',settled);document.fonts.removeEventListener('loadingdone',settled);
    window.removeEventListener('hashchange',onHash);document.removeEventListener('click',onAnchor);
    window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onViewport);window.removeEventListener('keydown',onKey);
    visualViewport?.removeEventListener('resize',onViewport);visualViewport?.removeEventListener('scroll',onViewport);reduced.removeEventListener('change',configure);host.removeEventListener('tanmay:story-phase',choose);reader.removeEventListener('scroll',read);
    restorePage();restoreSlots();delete runway.dataset.storySticky;['--story-height','--story-travel','--story-pin-top'].forEach(name=>runway.style.removeProperty(name));
    delete host.dataset.storyLayout;delete host.dataset.pageScroll;delete host.dataset.storyExit;host.style.removeProperty('--story-progress');
  };
}
