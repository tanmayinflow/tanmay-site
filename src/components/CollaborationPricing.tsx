import { previewCopy as p, previewText, previewWhatsApp } from "../preview-copy";
import { TRAINING_PRICES, REGULAR_TRAINING, formatTrainingPrice, type PricingLanguage } from "./collaboration-pricing.data";
import "./collaboration-pricing.css";

/** A single price list on Spolupráce, adjacent to the approved formats.
 * No tier cards, hidden prices, subscriptions or unapproved contractual terms.
 */
export default function CollaborationPricing({ lang = "cs", preview = false }: { lang?: string; preview?: boolean }) {
  const language: PricingLanguage = lang === "en" ? "en" : "cs";
  const text = (cs: string, en: string) => language === "cs" ? cs : en;
  const offer = preview && language === "cs" ? p.terms.cs : null;
  return (
    <section className="site-linen collaboration-pricing" id="cenik" data-start={offer ? "" : undefined} aria-labelledby="training-prices-title">
      <div className="wrap">
        <div className="pricing-heading">
          <h2 className="h-display h2" id="training-prices-title">{text("Ceník", "Prices")}</h2>
        </div>
        <table className="training-prices" role="table" aria-labelledby="training-prices-title" aria-describedby="regular-training-terms">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">{text("Trénink", "Training")}</th>
              <th scope="col" role="columnheader">{text("Délka", "Duration")}</th>
              <th scope="col" role="columnheader">{text("Cena", "Price per session")}</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {TRAINING_PRICES.map(item => (
              <tr key={item.id} role="row" data-price-id={item.id} className={item.regular ? "price-row-regular" : undefined}>
                <th scope="row" role="rowheader">
                  <span>{item.label[language]}</span>
                  {item.regular && <small>{text("Při předplacení alespoň " + REGULAR_TRAINING.minPrepaidSessions + "\u00a0tréninků", "When prepaid")}</small>}
                </th>
                <td className="price-duration" role="cell">{item.minutes}<span> {text("minut", "minutes")}</span></td>
                <td className="price-amount" role="cell">
                  <span className="price-value">{formatTrainingPrice(item.priceCzk, language)}</span>
                  {item.perPerson && <span className="price-unit">{text("za osobu", "per person")}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {offer ? <>
          <div className="pricing-details" id="regular-training-terms">
            <div>
              <h3>{offer.title} · {formatTrainingPrice(REGULAR_TRAINING.priceForFourCzk, language)}</h3>
              <p>{offer.details}</p>
            </div>
            <div>
              <h3>{offer.onlineTitle}</h3>
              <p>{offer.onlineDetails}</p>
            </div>
          </div>
          <div className="pricing-invite">
            <p>{offer.invitation}</p>
            <a className="pricing-contact go" href={previewWhatsApp(lang)} target="_blank" rel="noopener noreferrer">
              {previewText(p.cta,lang)}<span className="arw" aria-hidden="true">→</span>
            </a>
          </div>
        </> : (
          <div className="pricing-afterword">
            <p className="pricing-terms" id="regular-training-terms">
              {preview ? p.terms.en : <>
              {text("Zvýhodněná cena platí při předplacení alespoň ", "The reduced rate applies when you prepay for at least ")}
              <strong>{REGULAR_TRAINING.minPrepaidSessions}{text(" individuálních tréninků na měsíc od prvního tréninku", " one-to-one sessions for one month from the first session")}</strong>.
              {text(" Čtyři tréninky vyjdou na ", " Four sessions cost ")}
              <strong>{formatTrainingPrice(REGULAR_TRAINING.priceForFourCzk, language)}</strong>.
              {text(" Termíny domlouváme předem. Úvodní hovor (20 minut) je zdarma.", " We agree the dates and times in advance. The first call (20 minutes) is free.")}
              </>}
            </p>
            <a className="pricing-contact go" href="#kontakt">{preview ? previewText(p.cta,lang) : text("Domluvit trénink", "Arrange a session")}<span className="arw" aria-hidden="true">→</span></a>
          </div>
        )}
      </div>
    </section>
  );
}
