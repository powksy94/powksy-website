import powksyLogoLong from '../assets/Powksy-logo-long.png'
import { Heart } from 'lucide-react'
import { SUPPORT_URL } from '../config/support'
import { useI18n } from '../i18n/useI18n'

interface Props {
  onLegalClick: () => void
}

export default function Footer({ onLegalClick }: Props) {
  const { t } = useI18n()

  return (
    <footer className="bg-gray-950 border-t border-white/10 py-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <img src={powksyLogoLong} alt="Powksy" className="w-1/2 h-auto" />
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Powksy. {t.footer.rights}
        </p>
        <div className="flex items-center gap-4">
          {/* Plain external link: no Tipeee script or widget, so no third-party cookies */}
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-violet-400 hover:text-violet-300 text-xs transition-colors"
          >
            <Heart size={12} aria-hidden="true" />
            {t.footer.support}
          </a>
          <button
            onClick={onLegalClick}
            className="text-gray-600 hover:text-gray-400 text-xs transition-colors"
          >
            {t.footer.legal}
          </button>
        </div>
      </div>
    </footer>
  )
}
