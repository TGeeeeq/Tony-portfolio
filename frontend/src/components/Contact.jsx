import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { CONTACT } from '../mock';
import { useLang } from '../contexts/LanguageContext';
import SectionHead from './SectionHead';

const WEB3FORMS_KEY = 'c30dca56-d092-4037-a141-7609bcaf9bd2';

export default function Contact() {
  const { t } = useLang();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name,
          email,
          message,
          subject: `Web — ${name || 'nová zpráva'}`,
          from_name: 'antoninfigueroa.cz',
          botcheck: '',
        }),
      });
      const data = await res.json();
      if (data && data.success) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const [emailLocal, emailDomain] = CONTACT.email.split('@');
  const busy = status === 'sending';

  return (
    <section id="contact" className="band on-carbon" data-tone="carbon">
      <div className="wrap">
        <SectionHead label={t.contact.kicker} glyph="♕" move="5. Qxf7#" />
        <div className="grid lg:grid-cols-12 gap-x-14 gap-y-14">
          <div className="lg:col-span-5 reveal">
            <h2 className="h2">{t.contact.title}</h2>
            <p className="lead mt-6">{t.contact.subtitle}</p>
            <div className="mt-10">
              <p className="small soft">{t.contact.orReach}</p>
              <a href={`mailto:${CONTACT.email}`} className="link mt-1">{emailLocal}<wbr />@{emailDomain}</a>
              <br />
              <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="link">Instagram @{CONTACT.instagram}</a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 reveal space-y-8">
            <p className="font-mono text-[13px] soft" aria-hidden="true">holly@red-dwarf:~$ ./message --to tony</p>
            <input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
            <div className="grid md:grid-cols-2 gap-8">
              <label className="block">
                <span className="small soft">{t.contact.name}</span>
                <input type="text" name="name" required value={name} onChange={(e) => setName(e.target.value)} disabled={busy} className="field" autoComplete="name" />
              </label>
              <label className="block">
                <span className="small soft">{t.contact.email}</span>
                <input type="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={busy} className="field" autoComplete="email" />
              </label>
            </div>
            <label className="block">
              <span className="small soft">{t.contact.message}</span>
              <textarea name="message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} disabled={busy} className="field resize-y min-h-[130px]" />
            </label>
            <div className="flex items-center gap-6 flex-wrap">
              <button type="submit" disabled={busy} className="btn btn-solid">
                {busy && <Loader2 size={17} className="animate-spin" aria-hidden="true" />}
                {busy ? t.contact.sending : t.contact.send}
              </button>
              <p role="status" className={status === 'error' ? 'text-[#ff8f76]' : ''}>
                {status === 'sent' && t.contact.sent}
                {status === 'error' && t.contact.error}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
