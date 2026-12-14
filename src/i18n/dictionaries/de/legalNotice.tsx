import type { Dictionary } from '../../types'

export const legalNotice: Dictionary['legalNotice'] = {
  title: 'Impressum',
  back: 'Zurück',
  updated: 'Zuletzt aktualisiert:',
  publisher: {
    title: '1. Herausgeber der Website',
    intro: <>Die Website <strong className="text-white">powksy.com</strong> wird herausgegeben von:</>,
    name: 'Name:',
    status: 'Rechtsform:',
    statusValue: 'Einzelunternehmer (französischer Micro-Entrepreneur)',
    address: 'Adresse:',
    siret: 'SIRET:',
    email: 'E-Mail:',
  },
  director: { title: '2. Verantwortlich für den Inhalt' },
  hosting: {
    title: '3. Hosting',
    intro: 'Die Website wird gehostet von:',
    company: 'Unternehmen:',
    address: 'Adresse:',
    addressValue: '340 Pine Street, Suite 800, San Francisco, CA 94104, Vereinigte Staaten',
    website: 'Website:',
  },
  ip: {
    title: '4. Geistiges Eigentum',
    paragraphs: [
      <>
        Sämtliche Inhalte dieser Website (Texte, Bilder, Logos, Quellcode, Grafiken) sind ausschließliches Eigentum
        von <strong className="text-white">Powksy / Matthieu Uzan</strong>, sofern nicht anders angegeben.
      </>,
      'Jede Vervielfältigung, Darstellung, Änderung, Veröffentlichung oder Bearbeitung der Website oder von Teilen davon, gleich mit welchem Mittel oder Verfahren, ist ohne vorherige schriftliche Genehmigung von Matthieu Uzan untersagt.',
      'Die im Portfolio gezeigten Projekte bleiben Eigentum ihrer jeweiligen Urheber und dienen der Veranschaulichung der Fähigkeiten des Studios.',
    ],
  },
  data: {
    title: '5. Personenbezogene Daten',
    noCollection: 'Diese Website erhebt keine personenbezogenen Daten direkt über Formulare. Interaktionen beschränken sich auf Links zu Diensten Dritter (GitHub, LinkedIn, Discord, Tipeee), für die deren eigene Datenschutzrichtlinien gelten. Die Unterstützung über Tipeee wird vollständig von Tipeee abgewickelt: Powksy erhält keinerlei Zahlungsdaten.',
    rights: 'Gemäß der Datenschutz-Grundverordnung (DSGVO - Verordnung (EU) 2016/679) und dem französischen Datenschutzgesetz haben Sie das Recht auf Auskunft, Berichtigung, Widerspruch und Löschung Ihrer Daten. Um dieses Recht auszuüben, wenden Sie sich an:',
  },
  cookies: {
    title: '6. Cookies',
    text: (
      <>
        Diese Website verwendet keine Cookies zu Tracking-, Werbe- oder Verhaltensanalysezwecken.
        Zwei technische Werte werden im lokalen Speicher Ihres Browsers abgelegt:{' '}
        <code className="bg-white/10 px-1 rounded text-xs">powksy_welcomed</code>, damit der Begrüßungsbildschirm
        nur einmal angezeigt wird, und <code className="bg-white/10 px-1 rounded text-xs">powksy_lang</code>, um
        die gewählte Sprache zu speichern. Sie enthalten keine personenbezogenen Daten und werden nicht an Dritte
        weitergegeben.
      </>
    ),
  },
  liability: {
    title: '7. Haftungsbeschränkung',
    paragraphs: [
      'Powksy bemüht sich, genaue und aktuelle Informationen bereitzustellen. Die Richtigkeit, Vollständigkeit und Aktualität der Informationen kann jedoch nicht garantiert werden. Die Nutzung der Informationen und Inhalte der Website erfolgt auf eigene Verantwortung.',
      'Powksy haftet nicht für direkte oder indirekte Schäden, die aus dem Zugriff auf die Website oder der Nutzung ihrer Inhalte entstehen, noch für Links zu Websites Dritter, deren Inhalte Powksy nicht kontrolliert.',
    ],
  },
  law: {
    title: '8. Anwendbares Recht',
    text: 'Diese Website und ihr Impressum unterliegen französischem Recht. Im Streitfall und in Ermangelung einer gütlichen Einigung sind ausschließlich die französischen Gerichte zuständig.',
  },
}
