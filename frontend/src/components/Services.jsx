import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PRICING, PROJECTS, REALIZATIONS, CONTACT } from '../mock';
import { useLang } from '../contexts/LanguageContext';
import { goTo } from '../lib/goto';

function Head({ title, kind, text }) {
  return (
    <div className="reveal grid lg:grid-cols-12 gap-x-14 gap-y-4">
      <h2 className="h2 lg:col-span-6">{title}</h2>
      <div className="lg:col-span-6 lg:pt-3">
        <p className="small font-[480]">{kind}</p>
        <p className="lead mt-1">{text}</p>
      </div>
    </div>
  );
}

function Tick({ items, className = '' }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((x) => <li key={x} className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.72em] before:w-2.5 before:h-px before:bg-current">{x}</li>)}
    </ul>
  );
}

export default function Services() {
  const { t, lang } = useLang();
  const p = t.pricing;
  const navigate = useNavigate();
  const sprava = PRICING.services.find((s) => s.id === 'sprava-webu');
  const tvorba = PRICING.services.find((s) => s.id === 'tvorba-webu');
  const care = p.services['sprava-webu'], make = p.services['tvorba-webu'], tech = p.services['technicke-prace'];
  const cases = [...['nechmerust', 'csop'].map((id) => PROJECTS.find((x) => x.id === id)), ...REALIZATIONS].filter(Boolean);

  const goContact = () => {
    navigate('/');
    setTimeout(() => goTo('contact'), 200);
  };

  return (
    <>
      <section className="on-paper pt-32 md:pt-44 pb-16 md:pb-24" data-tone="paper">
        <div className="wrap grid lg:grid-cols-12 gap-x-14 gap-y-10 items-end">
          <div className="lg:col-span-7">
            <h1 className="h1">{p.title}</h1>
            <p className="lead mt-7">{p.subtitle}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="h3">{p.statement.replace(/e-mail/gi, (m) => m.replace('-', '\u2011'))}</p>
            <p className="soft mt-4">{p.forWhom}</p>
          </div>
        </div>
      </section>

      <section className="band on-paper !pt-8" data-tone="paper">
        <div className="wrap space-y-24 md:space-y-36">
          <div className="rule pt-10">
            <Head title={care.title} kind={p.kindPausal} text={care.description} />
            <div className="mt-12 grid md:grid-cols-3 reveal">
              {sprava.tiers.map((tier) => {
                const x = care.tiers[tier.key];
                return (
                  <div key={tier.key} className={`p-7 lg:p-9 border border-[color:var(--line)] -mt-px md:mt-0 md:-ml-px ${tier.highlighted ? 'on-carbon rounded-[5px]' : ''}`}>
                    <h3 className="h3">{x.name}</h3>
                    <p className="small soft mt-1">{tier.highlighted ? `${p.highlightBadge}. ${p.byAgreement}` : p.byAgreement}</p>
                    <Tick items={x.includes} className="mt-7" />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rule pt-10">
            <Head title={make.title} kind={p.kindProject} text={make.description} />
            <div className="mt-12 grid md:grid-cols-3 gap-x-10 gap-y-8 reveal">
              {tvorba.items.map(({ key }) => (
                <div key={key} className="rule pt-4">
                  <h3 className="h3">{make.items[key].name}</h3>
                  <p className="soft mt-2">{make.items[key].note}</p>
                </div>
              ))}
            </div>
            <h3 className="h3 mt-20 reveal">{p.realizaceLabel}</h3>
            <div className="mt-6 reveal">
              {cases.map((r) => (
                <div key={r.id} className="rule py-5 grid grid-cols-[52px_1fr] md:grid-cols-[52px_minmax(0,4fr)_minmax(0,6fr)_auto] gap-x-5 gap-y-1 items-center">
                  <span className="w-[52px] h-[52px] rounded-full bg-white overflow-hidden grid place-items-center row-span-2 md:row-span-1">
                    <img src={r.logo} alt="" loading="lazy" decoding="async" className="w-[84%] h-[84%] object-contain" />
                  </span>
                  <h4 className="font-[480] text-[19px] tracking-[-0.015em]">{r.name}</h4>
                  <p className="soft small col-start-2 md:col-start-auto">{r.summary[lang]}</p>
                  {r.website && <a className="link col-start-2 md:col-start-auto" href={r.website} target="_blank" rel="noreferrer" aria-label={`${r.name}, ${t.projects.visit}`}>{t.projects.visit} <ArrowUpRight size={16} aria-hidden="true" /></a>}
                </div>
              ))}
            </div>
          </div>

          <div className="rule pt-10">
            <Head title={tech.title} kind={p.kindHourly} text={tech.description} />
            <div className="mt-10 grid lg:grid-cols-12 gap-x-14 gap-y-6 reveal">
              <p className="lg:col-span-6 soft max-w-[26em]">{tech.note}</p>
              <Tick items={tech.examples} className="lg:col-span-6" />
            </div>
          </div>
        </div>
      </section>

      <section className="band on-carbon" data-tone="carbon">
        <div className="wrap">
          <h2 className="h2 max-w-[17em] reveal">{p.comparison.heading}</h2>
          <table className="w-full mt-12 border-collapse reveal text-left">
            <thead>
              <tr className="small soft">
                <td className="pb-3" />
                <th scope="col" className="pb-3 pl-4 font-[inherit] text-right">{p.comparison.agencyCol}</th>
                <th scope="col" className="pb-3 pl-4 font-[inherit] text-right">{p.comparison.meCol}</th>
              </tr>
            </thead>
            <tbody>
              {p.comparison.rows.map((row) => (
                <tr key={row.label} className="rule">
                  <th scope="row" className="py-5 pr-2 font-[430]">{row.label}</th>
                  <td className="py-5 pl-4 text-right tabular-nums soft max-sm:text-[15px]">{row.agency.replace(/(\d) (?=\d)/g, '$1\u00a0').replace(' Kč', '\u00a0Kč')}</td>
                  <td className="py-5 pl-4 text-right text-[#ff8f76] max-sm:text-[15px]">{p.byAgreement}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8 grid lg:grid-cols-2 gap-x-14 gap-y-6 reveal">
            <p className="small soft">{p.comparison.note}</p>
            <p>{p.scopeNote}</p>
          </div>
        </div>
      </section>

      <section className="split" data-tone="paper">
        <div className="split-half split-day">
          <h2 className="h3 !text-[clamp(1.5rem,2.4vw,2.2rem)]">{p.barter.heading}</h2>
          <p className="soft mt-5 max-w-[32em]">{p.barter.text}</p>
        </div>
        <div className="split-half on-carbon" data-tone="carbon">
          <h2 className="h3 !text-[clamp(1.5rem,2.4vw,2.2rem)]">{p.grants.heading}</h2>
          <p className="soft mt-5 max-w-[32em]">{p.grants.text}</p>
        </div>
      </section>

      <section className="band on-paper" data-tone="paper">
        <div className="wrap reveal">
          <h2 className="h1">{p.ctaHeading}</h2>
          <p className="lead mt-6">{p.ctaText}</p>
          <div className="mt-9 flex items-center gap-x-7 gap-y-3 flex-wrap">
            <button type="button" onClick={goContact} className="btn btn-solid">{p.ctaButton}</button>
            <a href={`mailto:${CONTACT.email}`} className="link">{CONTACT.email}</a>
          </div>
          <Link to="/" className="link mt-16">{p.back}</Link>
        </div>
      </section>
    </>
  );
}
