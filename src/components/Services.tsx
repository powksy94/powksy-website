import { motion } from 'framer-motion'
import { Globe, Smartphone } from 'lucide-react'
import dailyFactsLogo from '../assets/daily-facts-logo.png'
import nocturneLogo from '../assets/nocturne-logo.webp'
import passwordLogo from '../assets/password-mobile-app-logo.png'
import { SUPPORT_URL } from '../config/support'
import type { AppId } from '../i18n/types'
import { useI18n } from '../i18n/useI18n'

const webServices = [
  { label: 'React', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
  { label: 'Flask', color: 'bg-gray-500/20 text-gray-300 border-gray-500/30' },
  { label: 'Django', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
]

// packageId: Play Store id, null while the app isn't published yet
const mobileApps: { id: AppId; name: string; logo: string; packageId: string | null }[] = [
  { id: 'password', name: 'Password Mobile App', logo: passwordLogo, packageId: 'com.passwordmobileapp.app' },
  { id: 'dailyFacts', name: 'Daily Facts', logo: dailyFactsLogo, packageId: 'com.uzan.dailyfacts' },
  { id: 'nocturne', name: 'Nocturne', logo: nocturneLogo, packageId: 'com.nocturne.app' },
]

export default function Services() {
  const { locale, t } = useI18n()

  return (
    <section id="services" className="py-24 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">

        {/* Web Services */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.services.title}</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-20">
          <motion.div
            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-violet-500/50 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-12 h-12 bg-violet-600/20 rounded-xl flex items-center justify-center mb-6">
              <Globe className="text-violet-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">{t.services.web.title}</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              {t.services.web.desc}
            </p>
            <div className="flex gap-2 flex-wrap">
              {webServices.map(s => (
                <span key={s.label} className={`text-xs border px-3 py-1 rounded-full font-medium ${s.color}`}>
                  {s.label}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-violet-500/50 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-12 h-12 bg-violet-600/20 rounded-xl flex items-center justify-center mb-6">
              <Smartphone className="text-violet-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">{t.services.mobile.title}</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              {t.services.mobile.desc}
            </p>
            <span className="text-xs border border-blue-500/30 bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full font-medium">
              Flutter
            </span>
          </motion.div>
        </div>

        {/* Mobile Apps Showcase */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.services.appsTitle}</h2>
          <p className="text-gray-400">{t.services.appsSubtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {mobileApps.map((app, i) => (
            <motion.div
              key={app.name}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col hover:border-violet-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-5 text-2xl font-bold text-white overflow-hidden">
                {app.logo
                  ? <img src={app.logo} alt={app.name} className="w-full h-full object-contain" />
                  : app.name[0]
                }
              </div>

              <h3 className="text-lg font-semibold text-white mb-3">{app.name}</h3>

              <div className="text-gray-400 text-sm leading-relaxed mb-4 flex flex-col gap-1">
                {t.services.apps[app.id].description.map((d, j) => <p key={j}>{d}</p>)}
              </div>

              <ul className="text-gray-500 text-xs flex flex-col gap-1.5 mb-6 flex-1">
                {t.services.apps[app.id].features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <span className="text-violet-500 mt-0.5">•</span> {f}
                  </li>
                ))}
              </ul>

              {app.packageId ? (
                <a
                  href={`https://play.google.com/store/apps/details?id=${app.packageId}&hl=${locale.code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 bg-violet-600/20 border border-violet-500/40 text-violet-300 hover:bg-violet-600/30 hover:border-violet-500/70 transition-colors text-sm px-4 py-2.5 rounded-xl font-medium"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3.18 23.76a2 2 0 0 0 2.18-.22l12.76-7.37-2.9-2.9-12.04 10.49ZM.54 1.1A2 2 0 0 0 0 2.5v19a2 2 0 0 0 .54 1.4l.07.07L11.07 12.5v-.24L.61 1.03l-.07.07ZM20.65 10.23l-2.72-1.57-3.19 3.19 3.19 3.19 2.73-1.58a2.01 2.01 0 0 0 0-3.23ZM3.18.24 15.22 7.53l-2.9 2.9L.36.46A2 2 0 0 1 3.18.24Z"/>
                  </svg>
                  {t.services.playStore}
                </a>
              ) : (
                <button
                  disabled
                  className="mt-auto inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-gray-600 text-sm px-4 py-2.5 rounded-xl font-medium cursor-not-allowed"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3.18 23.76a2 2 0 0 0 2.18-.22l12.76-7.37-2.9-2.9-12.04 10.49ZM.54 1.1A2 2 0 0 0 0 2.5v19a2 2 0 0 0 .54 1.4l.07.07L11.07 12.5v-.24L.61 1.03l-.07.07ZM20.65 10.23l-2.72-1.57-3.19 3.19 3.19 3.19 2.73-1.58a2.01 2.01 0 0 0 0-3.23ZM3.18.24 15.22 7.53l-2.9 2.9L.36.46A2 2 0 0 1 3.18.24Z"/>
                  </svg>
                  {t.services.comingSoon}
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Discreet support line, same plain external link as the footer */}
        <p className="text-center text-sm text-gray-500 mt-10">
          {t.services.supportPrompt}{' '}
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-400 hover:text-violet-300 hover:underline underline-offset-4 transition-colors"
          >
            {t.services.supportLink}
          </a>
        </p>

      </div>
    </section>
  )
}
