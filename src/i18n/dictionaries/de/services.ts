import type { Dictionary } from '../../types'

export const services: Dictionary['services'] = {
  title: 'Was wir machen',
  subtitle: 'Von der Idee bis zur Veröffentlichung: leistungsstarke Web- und Mobile-Anwendungen.',
  web: {
    title: 'Webentwicklung',
    desc: 'Moderne, schnelle und skalierbare Websites und Webanwendungen.',
  },
  mobile: {
    title: 'Mobile Apps',
    desc: 'Plattformübergreifende Apps mit Flutter, für Android, iOS folgt in Kürze.',
  },
  backend: {
    title: 'Backend & APIs',
    desc: 'Sichere, leistungsstarke APIs: Authentifizierung, Datenbanken, Deployment und Wartung.',
  },
  banking: {
    title: 'Bankensysteme & COBOL',
    desc: 'COBOL-Batchverarbeitung: sequenzielle Dateien, fachliche Prüfungen, Finanzberechnungen und Kontrollberichte.',
  },
  appsTitle: 'Unsere Apps',
  appsSubtitle: 'Entdecken Sie die mobilen Apps von Powksy.',
  playStore: 'Im Play Store ansehen',
  comingSoon: 'Demnächst verfügbar',
  supportPrompt: 'Gefallen Ihnen die Apps?',
  supportLink: 'Unterstützen Sie ihre Entwicklung',
  apps: {
    password: {
      description: [
        'Plattformübergreifende mobile App, entwickelt mit Flutter',
        'Sichere Passwortspeicherung mit Firebase Authentication und Firestore',
      ],
      features: [
        'Erstellung und Verwaltung von Benutzerkonten mit Datenverschlüsselung',
        'Zufälliger Passwortgenerator mit anpassbaren Kriterien',
        'Intuitive Benutzeroberfläche mit Navigation zwischen den Bereichen',
        'Echtzeit-Synchronisierung zwischen Geräten über Firebase',
      ],
    },
    dailyFacts: {
      description: [
        'Plattformübergreifende mobile App',
        'Flutter-Architektur für Bildschirme und Logik',
      ],
      features: [
        'Dynamische Anzeige von Anekdoten',
        'Neue Anekdoten über ein Formular hinzufügen',
        'Flüssige Navigation zwischen den Bereichen der App',
        'Einfache und schnelle mobile Oberfläche',
      ],
    },
    nocturne: {
      description: [
        'Plattformübergreifende Dating-App, entwickelt mit Flutter',
        'Dart-Architektur mit nativen Komponenten (C++, Swift)',
      ],
      features: [
        'Benutzerprofile mit flüssiger Navigation',
        'Matching-System zwischen Nutzern',
        'Verwaltung von Interaktionen (Like, Pass) mit Animationen',
        'Navigation zwischen den Bereichen der App',
      ],
    },
  },
}
