import { previewCopy, previewText, previewWhatsApp } from '../preview-copy';
import { useRef } from 'react';
import { useProcessConnectors } from './PreviewMotion';
import { PreviewProcessRoad } from './PreviewProcessRoad';

// Owner's latest mobile wording; the desktop proposal keeps its reviewed copy.
export const mobilePreviewCopy={...previewCopy,
 clientStripCs: {
   title: 'Už spolu trénujeme?',
   text: 'Tvůj plán, termíny a pokroky na jednom místě.',
   action: 'Vstoupit do aplikace',
 },
 oldTitle:['Jak se může změnit tvůj vztah k pohybu?','The old way, or a new practice?'],
 bio:previewCopy.bio.map(text=>text.replace(' a jasná priorita','').replace(' and a clear priority','')),
 cheer:previewCopy.cheer.map(text=>text.replace('roztleskávač a rovnocenný přítel','roztleskávač, průvodce a rovnocenný přítel').replace('cheerleader and a friend on equal terms','cheerleader, guide and a friend on equal terms').replace('hecuju tě','povzbuzuju').replace('push you on','encourage you')),
 destination:[previewCopy.destination[0],'A stronger, lighter body you like. Energy for the whole day. Confidence and calm in your own body. Movement you look forward to.'],
 needsClose:[previewCopy.needsClose[0],'We will overcome the gap together.\nStep by step.'],
 forItems:previewCopy.forItems.map(([cs,en])=>{
   const sentence=en.replace('many strong years ahead,','many strong, pain-free years ahead.').replace(/[,.;]$/,'.');
   return [cs,sentence.charAt(0).toUpperCase()+sentence.slice(1)];
 }),
 notFor:['Není to pro tebe, když hledáš rychlé zázraky za týden.','This is not for you if you are looking for quick miracles in a week.'],
 qualification:['Můj příběh a vzdělání','My full accredited education and personal story'],
 workClosingLead:['Třeba první muscle-up. Nebo se na cvičení zase těšit. Na první hodině v Praze nebo online společně zjistíme, kde začít.',previewCopy.closingLead[1]],
 firstCta:['Chci první trénink','I want my first session'],
 closingCallCta:['Hovor zdarma · 20 min',previewCopy.cta[1]],
 closingEmailCta:['Napiš e-mail','Send an email'],
};

export function StartReason({ lang }: { lang: string }) {
  const reason = previewCopy.why[lang === 'en' ? 1 : 0];
  if (typeof reason === 'string') return <>{reason}</>;
  return <><strong>{reason.question}</strong><br/>{reason.answer}</>;
}

export function TrainingWeek({ lang }: { lang: string }) {
  const title = previewText(previewCopy.weekTitle, lang);
  const week = previewCopy.week[lang === 'en' ? 1 : 0];
  if (typeof week === 'string') {
    return <>
      <h3>{title.split(/(\([^)]*\))/).map((part, index) => part.startsWith('(')
        ? <span className="preview-week-example" key={index}>{part}</span> : part)}</h3>
      <p>{week}</p>
    </>;
  }
  return <>
    <h3 style={{ marginBottom: '0.35em', textWrap: 'balance' }}>{title}</h3>
    <p style={{ textWrap: 'balance' }}><strong>{week.summary}</strong></p>
    {week.paragraphs.map(([day, text]) => (
      <p key={day} style={{ marginTop: '0.85em' }}><strong>{day}</strong>{' '}{text}</p>
    ))}
  </>;
}

export function CoachBio({ lang, className }: { lang: string; className: string }) {
  const text = previewText(mobilePreviewCopy.bio, lang);
  return text.split('\n\n').map((paragraph, index) => (
    <p key={paragraph} className={className} style={index ? { marginTop: '0.85em' } : undefined}>
      {paragraph}
    </p>
  ));
}

export function StartPrice({ lang, mobile = false }: { lang: string; mobile?: boolean }) {
  const en = lang === 'en';
  const c = (pair: readonly string[]) => previewText(pair, lang);
  const call = previewWhatsApp(lang);
  return <div className={mobile ? 'preview-work-price' : 'responsive-work-price'}>
    <p><strong className={en ? undefined : 'start-total'}>{c(previewCopy.price)}</strong></p>
    <p className="small">{c(previewCopy.priceSmall)}{en ? ' ' : <br/>}
      <a className="price-jump" href="#cenik">{en ? 'Full price list' : 'Celý ceník'}</a>
    </p>
    <a className={mobile ? 'preview-work-button' : 'responsive-work-button'} href={previewWhatsApp(lang, true)} target="_blank" rel="noopener noreferrer">{c(mobilePreviewCopy.firstCta)}</a>
    {en ? (
      <a className={mobile ? 'm-text-link release-consultation' : 'release-consultation'} href={call} target="_blank" rel="noopener noreferrer">Still unsure? Book 20 free minutes.</a>
    ) : <>
      <p className="small start-message">Stačí mi napsat na WhatsApp.</p>
      <p className="small start-call">Nebo si nejdřív zavoláme.<br/>
        <a href={call} target="_blank" rel="noopener noreferrer">20 minut zdarma a nezávazně.</a>
      </p>
    </>}
  </div>;
}

export function PreviewCurveArrow({className='',connector=false}:{className?:string;connector?:boolean}) {
 return <svg className={'preview-curve-arrow '+className} viewBox={connector?'0 0 100 100':'0 0 88 110'} fill="none" aria-hidden="true"><path d={connector?'M14 12 C78 2 88 48 48 83':'M68 7 C72 49 53 72 18 92'} stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 8"/><path d={connector?'M48 68 L45 85 L62 81':'M22 77 L16 94 L34 97'} stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function PreviewSteps({lang,work=false,included=false}:{lang:string;work?:boolean;included?:boolean}) {
 const root=useRef<HTMLOListElement>(null);useProcessConnectors(root,lang+work+included);
 const steps=included?previewCopy.startItems:work?previewCopy.workSteps:previewCopy.steps;
 const content=<ol ref={root} className={'preview-process-steps'+(included?' preview-included-steps':'')}>{steps.map((step,i)=><li key={i}><div><h3>{!included&&<span className="preview-step-number" aria-hidden="true">0{i+1}</span>}<span className="preview-step-title">{previewText(step[0],lang)}</span></h3><p><span className="preview-step-copy">{work&&i===0?previewText(step[1],lang).split(/ (?=Odejdeš |You leave )/).map((sentence,index)=><span className="preview-step-sentence" key={sentence}>{index>0?' ':''}{sentence}</span>):previewText(step[1],lang)}</span></p></div>{!work&&i<steps.length-1&&<PreviewCurveArrow connector className={i%2===0?'preview-turn-right':'preview-turn-left'}/>}</li>)}</ol>;
 return work?<PreviewProcessRoad lang={lang}>{content}</PreviewProcessRoad>:content;
}
