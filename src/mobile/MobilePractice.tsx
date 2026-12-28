import { TanmayCalligraphy } from '../components/FinalArtwork';
import { emphasizeCopy } from '../components/content-emphasis';
import MobilePracticeAnchors, { PracticeAnchorText } from './MobilePracticeAnchors';
import ReflectionStatement from '../components/ReflectionStatement';
import { routePath } from '../site.js';
import { approvedLists } from './approved-content';
import { copy, Chapter, Detail, Photo } from './MobileElements';
import { MobileEditorialLink } from './MobileEditorialLink';
import { RichText } from './MobileRichText';
import { StoryCard } from './MobileStoryCard';
import { MobileHero } from './MobileShared';

export function PracticeInvitation({lang, mobile = false}: {lang: string; mobile?: boolean}) {
  const paragraphs = copy('PagePraxe', 35, lang).split('\n\n');
  return paragraphs.map((text, index) => (
    <p key={text} className={mobile ? undefined : 'body-txt rv d1'}
      style={{margin:mobile ? undefined : '18px auto 0',textWrap:'balance'}}>
      {index > 0 && index === paragraphs.length - 1 ? <strong>{text}</strong> : <RichText>{text}</RichText>}
    </p>
  ));
}

export function PracticeMeaningDetails({lang, mobile = false}: {lang: string; mobile?: boolean}) {
  const paragraphs = [30, 31].flatMap(index => copy('PagePraxe', index, lang).split('\n\n'));
  const extraPhrases = ['A kde končí trénink a začíná život?', 'And where does training end and life begin?'];
  return paragraphs.map(text => (
    <p key={text} className={mobile ? undefined : 'body-txt rv d2'} style={{textWrap:'balance'}}>
      {emphasizeCopy(text, {extraPhrases})}
    </p>
  ));
}

export function PracticeReflectionBody({lang}: {lang: string}) {
  return copy('PagePraxe', 23, lang).split('\n\n').map((paragraph, index) => (
    <p key={paragraph} style={{textWrap:'balance',marginTop:index ? '0.75em' : undefined}}><RichText>{paragraph}</RichText></p>
  ));
}

export function PracticeSessionClosing({lang}: {lang: string}) {
  const [lead, closing] = lang === 'en' ? [
    'I’d take three clean reps over three hundred sloppy ones any day.',
    'Sometimes less is more. Especially in strength training.',
  ] : [
    'Tři čistá opakování pro mě mají mnohem větší cenu než tři sta odbytých.',
    'Méně je někdy víc. V silovém tréninku obzvlášť.',
  ];
  return <p className="practice-session-closing body-txt" style={{marginBlock:'1.5em 1em',textWrap:'balance'}}>
    <strong className="copy-emphasis" style={{display:'block'}}>{lead}</strong>{' '}
    {closing}
  </p>;
}

export function PracticeSessionIntro({lang}: {lang: string}) {
  return <PracticeSessionText text={copy('PagePraxe', 18, lang)}/>;
}

export function PracticeSessionText({text}: {text: string}) {
  const [lead, closing] = text.split('\n\n');
  if (!closing) return <RichText>{lead}</RichText>;
  return <>{lead}{' '}<strong className="copy-emphasis" style={{display:'block',marginTop:'0.75em'}}>{closing}</strong></>;
}

export function PracticeDefinition({lang, mobile = false}: {lang: string; mobile?: boolean}) {
  const blocks = lang === 'en' ? [6, 7] : [6];
  const paragraphs = blocks.flatMap(index => copy('PagePraxe', index, lang).split('\n\n'));
  const extraPhrases = lang === 'en'
    ? ['Luckily, you can practise both.', 'Coming back takes practice too.']
    : ['Naštěstí se dá trénovat obojí.'];
  return <div className={mobile ? 'm7-definition-copy' : 'page-intro rv d1'}>
    {paragraphs.map((text, index) => (
      <p key={text} style={!mobile && index > 0 ? {marginTop:'1em'} : undefined}>
        {emphasizeCopy(text, {extraPhrases})}
      </p>
    ))}
  </div>;
}

export default function MobilePractice({lang}:{lang:string}) {
  const c=(i:number)=>copy('PagePraxe',i,lang);
  return <>
    <MobileHero page="practice" lang={lang}/>
    <Chapter title={c(5)} id="mobilni-obsah" className="m-practice-intro m-definition m7-practice-definition">
      <PracticeDefinition lang={lang} mobile/>
    </Chapter>
    <Chapter title={c(13)} eyebrow={c(12)} className="m-anchors m-dark">
      <div className="m-page-lead"><PracticeAnchorText text={c(14)}/></div><MobilePracticeAnchors lang={lang} stance={c(15)}/>
    </Chapter>
    <Chapter title={c(17)} className="m-practice-session">
      <p><PracticeSessionIntro lang={lang}/></p><p className="m-eyebrow m-session-topics">{c(19)}</p>
      <div className="m-session-composition m7-session-composition"><div className="m7-session-topics">{approvedLists.PagePraxe.session.map(r=><StoryCard key={r[0]} title={r[lang==='en'?3:1]} lang={lang} className="m7-session-topic"><p><PracticeSessionText text={r[lang==='en'?4:2]}/></p></StoryCard>)}</div><Photo asset="rings" alt={c(20)} className="m-rings"/></div>
      <PracticeSessionClosing lang={lang}/>
    </Chapter>
    <Chapter title={c(21)} className="m-reflection">
      <p className="m-statement m7-reflection-subtitle" style={{textWrap:'balance'}}>{c(22)}</p><PracticeReflectionBody lang={lang}/><ReflectionStatement text={c(24)}/>
    </Chapter>
    <Chapter title={c(28)} eyebrow={c(27)} className="m-meaning m-dark">
      <div className="m-meaning-origin"><TanmayCalligraphy/><div className="m-etymology"><strong className="etymology-term">tad</strong> · {c(25)}<br/><strong className="etymology-term">-maya</strong> · {lang==='en'?'formed from it':'z toho utvořený'}<br/>→ <strong className="etymology-term">tanmaya</strong></div></div>
      <p><RichText>{c(29)}</RichText></p><Detail title={lang==='en'?'Read more':'Číst dál'} className="m7-meaning-more" arrow><PracticeMeaningDetails lang={lang} mobile/></Detail>
      <p className="m-meaning-path"><RichText>{c(32)}</RichText></p><p className="m-meaning-closing" style={{textWrap:'balance'}}><RichText>{c(33)}</RichText></p>
    </Chapter>
    <Chapter title={c(34)} className="m-offer">
      <PracticeInvitation lang={lang} mobile/>
      <MobileEditorialLink href={routePath('spoluprace',lang)}>{c(36)}</MobileEditorialLink>
    </Chapter>
  </>;
}
