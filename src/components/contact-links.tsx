import { emailAddress, phoneNumber, type Locale } from '@/content/site'
import styles from './contact-links.module.css'

type ContactProps = {
  locale: Locale
  className?: string
  label?: string
}

type EmailProps = ContactProps & { subject?: string }

export function EmailLink({ locale, className, label, subject }: EmailProps) {
  const href = `mailto:${emailAddress}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
  return <a className={[styles.action, className].filter(Boolean).join(' ')} href={href}>
    {label ?? (locale === 'en' ? 'Email me' : 'Kirjuta mulle')}
  </a>
}

export function CallLink({ locale, className, label }: ContactProps) {
  return <a className={[styles.action, className].filter(Boolean).join(' ')} href={`tel:${phoneNumber.replace(/\s/g, '')}`}>
    {label ?? (locale === 'en' ? 'Call me' : 'Helista mulle')}
  </a>
}

export function ContactActions({ locale }: { locale: Locale }) {
  return <div className={styles.actions}>
    <EmailLink locale={locale} />
    <CallLink locale={locale} />
  </div>
}
