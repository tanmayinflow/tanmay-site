import { previewCopy, previewText, previewWhatsApp } from '../preview-copy';
import { useRef } from 'react';
import { useProcessConnectors } from './PreviewMotion';
import { PreviewProcessRoad } from './PreviewProcessRoad';

// Shared wording and actions for both layouts.
export const mobilePreviewCopy={...previewCopy,
 clientStripCs: {
   title: 'Už spolu trénujeme?',
   text: 'Tvůj plán, termíny a pokroky na jednom místě.',
   action: 'Vstoupit do aplikace',
 },
 clientStripEn: {
   title: 'Already training with me?',
   text: 'Your plan, bookings and progress, all in one place.',
   action: 'Open the app',
 },
 oldTitle:['Jak se může změnit tvůj vztah k pohybu?',previewCopy.oldTitle[1]],
 notFor:['Není to pro tebe, když hledáš rychlé zázraky za týden.','This is not for you if you are looking for quick miracles in a week.'],
 qualification:['Můj příběh a vzdělání',previewCopy.qualification[1]],
 workClosingLead:['Třeba první muscle-up. Nebo se na cvičení zase těšit. Na první hodině v Praze nebo online společně zjistíme, kde začít.','Maybe it’s your first muscle-up. Or maybe you’d just like to look forward to training again. Let’s spend an hour together in Prague or online and find out where to start.'],
 firstCta:['Chci první trénink',previewCopy.firstCta[1]],
 closingCallCta:['Hovor zdarma · 20 min','Free 20-minute call'],
 closingEmailCta:['Napiš e-mail','Email me'],
};

export function StartReason({ lang }: { lang: string }) {
  const reason = previewCopy.why[lang === 'en' ? 1 : 0];
  return <><strong>{reason.question}</strong><br/>{reason.answer}</>;
}

export function TrainingWeek({ lang }: { lang: string }) {
  const title = previewText(previewCopy.weekTitle, lang);
  const week = previewCopy.week[lang === 'en' ? 1 : 0];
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
    <p><strong className="start-total">{c(previewCopy.price)}</strong></p>
    <p className="small">{c(previewCopy.priceSmall)}<br/>
      <a className="price-jump" href="#cenik">{en ? 'Full price list' : 'Celý ceník'}</a>
    </p>
    <a className={mobile ? 'preview-work-button' : 'responsive-work-button'} href={previewWhatsApp(lang, true)} target="_blank" rel="noopener noreferrer">{c(mobilePreviewCopy.firstCta)}</a>
    <p className="small start-message">{en ? "Just send me a message on WhatsApp." : "Stačí mi napsat na WhatsApp."}</p>
    <p className="small start-call">{en ? "Prefer a quick chat first?" : "Nebo si nejdřív zavoláme."}<br/>
      <a href={call} target="_blank" rel="noopener noreferrer">{en ? "20 minutes, free. No obligation." : "20 minut zdarma a nezávazně."}</a>
    </p>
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
