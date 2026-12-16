import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import identityImage from './assets/coaching-identity.png'

const copy = {
  fr: {
    welcome: 'Prêt(e) à commencer votre parcours fitness ?',
    subtitle: 'Contactez-moi et faisons le premier pas ensemble.',
    coach: 'Coach sportif personnel – Abderrahmane',
    name: 'Nom complet', email: 'Adresse e-mail', message: 'Votre message',
    nameHint: 'Votre nom', emailHint: 'vous@exemple.com', messageHint: 'Comment puis-je vous aider ?',
    terms: "J’accepte les conditions générales.", send: 'Envoyer',
    errors: { name: 'Veuillez indiquer votre nom complet.', email: 'Veuillez saisir une adresse e-mail valide.', message: 'Veuillez écrire votre message.', terms: 'Veuillez accepter les conditions générales.' },
    footer: 'Créé pour ABDOMESS 24 – Coach sportif personnel',
    wa: { intro: 'Bonjour Abderrahmane,', name: 'Nom', email: 'E-mail', message: 'Message' }
  },
  en: {
    welcome: 'Ready to start your fitness journey?',
    subtitle: "Get in touch and let's take the first step together.",
    coach: 'Personal Trainer – Abderrahmane',
    name: 'Full Name', email: 'Email Address', message: 'Your Message',
    nameHint: 'Your full name', emailHint: 'you@example.com', messageHint: 'How can I help you?',
    terms: 'I accept the terms and conditions.', send: 'Send Message',
    errors: { name: 'Please enter your full name.', email: 'Please enter a valid email address.', message: 'Please write your message.', terms: 'Please accept the terms and conditions.' },
    footer: 'Created for ABDOMESS 24 – Personal Trainer',
    wa: { intro: 'Hello Abderrahmane,', name: 'Name', email: 'Email', message: 'Message' }
  },
  ar: {
    welcome: 'هل أنت مستعد لبدء رحلتك الرياضية؟',
    subtitle: 'تواصل معي ولنبدأ الخطوة الأولى معًا.',
    coach: 'مدرب رياضي شخصي – عبد الرحمن',
    name: 'الاسم الكامل', email: 'البريد الإلكتروني', message: 'رسالتك',
    nameHint: 'اكتب اسمك الكامل', emailHint: 'you@example.com', messageHint: 'كيف يمكنني مساعدتك؟',
    terms: 'أوافق على الشروط والأحكام.', send: 'إرسال الرسالة',
    errors: { name: 'يرجى إدخال الاسم الكامل.', email: 'يرجى إدخال بريد إلكتروني صحيح.', message: 'يرجى كتابة رسالتك.', terms: 'يرجى الموافقة على الشروط والأحكام.' },
    footer: 'صُنع لصالح ABDOMESS 24 – مدرب رياضي شخصي',
    wa: { intro: 'مرحبًا عبد الرحمن،', name: 'الاسم', email: 'البريد الإلكتروني', message: 'الرسالة' }
  }
}

function App() {
  const [language, setLanguage] = useState(() => sessionStorage.getItem('abdomess24-language') || 'fr')
  const [form, setForm] = useState({ name: '', email: '', message: '', terms: false })
  const [errors, setErrors] = useState({})
  const t = copy[language]
  const isArabic = language === 'ar'

  useEffect(() => {
    sessionStorage.setItem('abdomess24-language', language)
    document.documentElement.lang = language
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
    document.title = isArabic ? 'ABDOMESS 24 — مدرب رياضي شخصي' : 'ABDOMESS 24 — Personal Trainer'
  }, [language, isArabic])

  function changeLanguage(next) { setLanguage(next); setErrors({}) }
  function update(e) { const { name, value, type, checked } = e.target; setForm((old) => ({ ...old, [name]: type === 'checkbox' ? checked : value })); setErrors((old) => ({ ...old, [name]: '' })) }
  function submit(e) {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = t.errors.name
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = t.errors.email
    if (!form.message.trim()) next.message = t.errors.message
    if (!form.terms) next.terms = t.errors.terms
    if (Object.keys(next).length) return setErrors(next)
    const message = `${t.wa.intro}\n\n${t.wa.name}: ${form.name.trim()}\n${t.wa.email}: ${form.email.trim()}\n${t.wa.message}: ${form.message.trim()}`
    window.open(`https://wa.me/212607281770?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return <main className={isArabic ? 'rtl' : ''}>
    <section className="card" aria-label="ABDOMESS 24 contact">
      <div className="hero">
        <img src={identityImage} alt="ABDOMESS 24 coaching identity" />
        <div className="hero-shade" />
        <p className="brand">ABDOMESS <span>24</span></p>
        <div className="language" aria-label="Language selector">
          {['fr', 'en', 'ar'].map((code, index) => <span key={code}><button className={language === code ? 'active' : ''} onClick={() => changeLanguage(code)} aria-pressed={language === code}>{code.toUpperCase()}</button>{index < 2 && <i>|</i>}</span>)}
        </div>
      </div>
      <div className="portrait-wrap"><div className="portrait"><img src={identityImage} alt="Abderrahmane, ABDOMESS 24 coach" /></div></div>
      <div className="content">
        <header>
          <p className="eyebrow">ABDOMESS 24</p>
          <h1>{t.welcome}</h1>
          <p className="subtitle">{t.subtitle}</p>
          <p className="coach">{t.coach}</p>
        </header>
        <form onSubmit={submit} noValidate>
          <Field label={t.name} name="name" value={form.name} placeholder={t.nameHint} error={errors.name} onChange={update} />
          <Field label={t.email} name="email" value={form.email} placeholder={t.emailHint} error={errors.email} onChange={update} type="email" />
          <Field label={t.message} name="message" value={form.message} placeholder={t.messageHint} error={errors.message} onChange={update} textarea />
          <label className={`terms ${errors.terms ? 'invalid' : ''}`}><input type="checkbox" name="terms" checked={form.terms} onChange={update} /><span className="check" aria-hidden="true">✓</span><span>{t.terms}</span></label>
          {errors.terms && <p className="error terms-error" role="alert">{errors.terms}</p>}
          <button className="send" type="submit">{t.send}<span aria-hidden="true">↗</span></button>
        </form>
      </div>
      <footer>{t.footer}</footer>
    </section>
  </main>
}

function Field({ label, name, type = 'text', textarea, error, ...props }) {
  const id = `field-${name}`
  return <div className="field"><label htmlFor={id}>{label}</label>{textarea ? <textarea id={id} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} /> : <input id={id} name={name} type={type} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />}{error && <p className="error" id={`${id}-error`} role="alert">{error}</p>}</div>
}

createRoot(document.getElementById('root')).render(<App />)
