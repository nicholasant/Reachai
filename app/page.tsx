'use client'

import { useState, useRef } from 'react'
import styles from './page.module.css'

const TONES = [
  'Direct & confident',
  'Warm & casual',
  'Executive-level',
  'Curious & low-pressure',
  'Witty & clever',
]

export default function Home() {
  const [prospect, setProspect] = useState('')
  const [offer, setOffer] = useState('')
  const [tone, setTone] = useState(TONES[0])
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState('')
  const outputRef = useRef<HTMLDivElement>(null)

  async function generateEmail() {
    if (!prospect.trim() || !offer.trim()) {
      showToast('Add prospect info and your offer first!')
      return
    }
    setLoading(true)
    setOutput('')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prospect, offer, tone }),
      })

      if (!res.ok) throw new Error('API error')

      const reader = res.body!.getReader()
      const decoder = new TextDecoder()
      let full = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        full += decoder.decode(value)
        setOutput(full)
      }
    } catch {
      showToast('Error generating — check your API key in .env.local')
    } finally {
      setLoading(false)
    }
  }

  function copyEmail() {
    navigator.clipboard.writeText(output).then(() => showToast('Copied to clipboard!'))
  }

  function showToast(msg: string) {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.logo}>Reach<span className={styles.logoDot}>.</span>ai</div>
        <div className={styles.navLinks}>
          <a href="#pricing">Pricing</a>
          <a href="mailto:hello@reach.ai">Contact</a>
        </div>
        <button className={styles.navPill} onClick={() => document.getElementById('app')?.scrollIntoView({ behavior: 'smooth' })}>
          Try free →
        </button>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.eyebrow}>✦ <span>Powered by Claude AI</span> — no templates, real personalization</div>
        <h1 className={styles.h1}>Cold emails that<br /><em>actually</em> get replies.</h1>
        <p className={styles.heroSub}>Paste a prospect's context and your offer. Get a hyper-personalized cold email in 10 seconds — not a template with {'{first_name}'} swaps.</p>
        <div className={styles.ctaGroup}>
          <button className={styles.btnPrimary} onClick={() => document.getElementById('app')?.scrollIntoView({ behavior: 'smooth' })}>
            Generate your first email →
          </button>
          <button className={styles.btnGhost} onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>
            See pricing
          </button>
        </div>
        <p className={styles.socialProof}><strong>2,400+</strong> emails generated today · avg reply rate <strong>18.4%</strong></p>
      </section>

      <div className={styles.divider} />

      {/* STATS */}
      <div className={styles.statsBar}>
        {[
          { num: '18.4%', label: 'Avg reply rate' },
          { num: '10s', label: 'Per email' },
          { num: '4.8×', label: 'Vs templates' },
        ].map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statNum}>{s.num}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* APP */}
      <section className={styles.appSection} id="app">
        <div className={styles.sectionLabel}>Live demo — try it now</div>
        <div className={styles.appCard}>
          <div className={styles.toolbar}>
            <span className={`${styles.dot} ${styles.dotR}`} />
            <span className={`${styles.dot} ${styles.dotY}`} />
            <span className={`${styles.dot} ${styles.dotG}`} />
            <span className={styles.url}>reach.ai/compose</span>
          </div>
          <div className={styles.appBody}>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Prospect info</label>
              <textarea
                value={prospect}
                onChange={e => setProspect(e.target.value)}
                placeholder="Paste anything: LinkedIn bio, company description, recent news, job posting, tweet... The more context, the better the email."
                rows={5}
                className={styles.textarea}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Your offer</label>
              <textarea
                value={offer}
                onChange={e => setOffer(e.target.value)}
                placeholder="What are you selling or proposing? Be specific about the value you deliver and who you help."
                rows={5}
                className={styles.textarea}
              />
            </div>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label className={styles.fieldLabel}>Tone</label>
              <div className={styles.toneGroup}>
                {TONES.map(t => (
                  <button
                    key={t}
                    className={`${styles.tonePill} ${tone === t ? styles.tonePillActive : ''}`}
                    onClick={() => setTone(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <button className={styles.generateBtn} onClick={generateEmail} disabled={loading}>
                {loading ? '⏳ Generating...' : '→ Generate email'}
              </button>
            </div>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label className={styles.fieldLabel}>Generated email</label>
              <div className={`${styles.outputArea} ${output ? styles.hasContent : ''}`} ref={outputRef}>
                {!output && !loading && (
                  <span className={styles.placeholder}>Your personalized email will appear here...</span>
                )}
                {output && (
                  <button className={styles.copyBtn} onClick={copyEmail}>Copy</button>
                )}
                <span style={{ whiteSpace: 'pre-wrap' }}>
                  {output}
                  {loading && <span className="cursor" />}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className={styles.pricingSection} id="pricing">
        <div className={styles.sectionLabel}>Pricing</div>
        <div className={styles.pricingGrid}>
          {[
            {
              name: 'Starter', price: '$29', period: '/mo',
              desc: 'For freelancers and solo founders just getting started.',
              features: ['100 emails / month', '5 tone presets', 'Copy & export', 'Email support'],
              featured: false,
            },
            {
              name: 'Pro', price: '$79', period: '/mo',
              desc: 'For SDRs and sales teams who send volume and track results.',
              features: ['Unlimited emails', 'Custom tone profiles', 'Subject line variants', 'CSV bulk mode', 'CRM integrations', 'Priority support'],
              featured: true,
            },
            {
              name: 'Team', price: '$199', period: '/mo',
              desc: 'For sales teams of 5+ that need shared templates and analytics.',
              features: ['Everything in Pro', 'Up to 10 seats', 'Team playbooks', 'Reply rate analytics', 'Dedicated CSM'],
              featured: false,
            },
          ].map(plan => (
            <div key={plan.name} className={`${styles.planCard} ${plan.featured ? styles.planFeatured : ''}`}>
              {plan.featured && <div className={styles.planBadge}>Most popular</div>}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.planPrice}>{plan.price}<span>{plan.period}</span></div>
              <p className={styles.planDesc}>{plan.desc}</p>
              <ul className={styles.planFeatures}>
                {plan.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <button className={styles.planCta}>
                {plan.featured ? 'Start free trial' : plan.name === 'Team' ? 'Talk to sales' : 'Get started'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <strong>Reach.ai</strong> · Built with Claude · © 2026
      </footer>

      {/* TOAST */}
      {toast && <div className={styles.toast}>{toast}</div>}
    </>
  )
}
