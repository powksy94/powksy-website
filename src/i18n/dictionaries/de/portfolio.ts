import type { Dictionary } from '../../types'

export const portfolio: Dictionary['portfolio'] = {
  title: 'Unsere Projekte',
  subtitle: 'Eine Auswahl an Projekten aus Web, Mobile und Systemprogrammierung.',
  projects: {
    discordBot: {
      title: 'Discord-Bot',
      description: 'Bot für einen Discord-Server mit Zitaten, interaktivem Menü, Audiowiedergabe und Rollenverwaltung.',
    },
    aliceConsole: {
      title: 'Konsolenspiel - Alice in Bordeland',
      description: 'Konsolenspiel nach einem Manga, mit Zufallsgenerierung und Mehrspielermodus.',
    },
    fileAnalyzer: {
      title: 'Website zur Analyse von Dateien und URLs',
      description: 'Website mit Datei- und URL-Analyse, Log-Verwaltung für Admins, Benutzer-Authentifizierung und SQLite-Datenbank.',
    },
    hashCompare: {
      title: 'Hash Compare',
      description: 'Python-Tool zum Vergleichen von Dateien per Hash-Fingerabdruck, mit Fokus auf Sicherheit und Integrität.',
    },
    passwordApp: {
      title: 'Password Mobile App',
      description: 'Flutter-App zur sicheren Passwortverwaltung mit Firebase und integriertem Generator.',
    },
    aliceTrain: {
      title: 'AliceinBorderland Train Game',
      description: 'C#-Überlebensspiel für die Konsole in einem Zug, mit Zufallsereignissen und Siegbedingungen.',
    },
    passwordBackend: {
      title: 'Backend-API - Password App',
      description: 'Backend mit Express.js und MongoDB: Authentifizierung, verschlüsseltes CRUD und REST-API für die mobile App.',
    },
    anecdoteApp: {
      title: 'Anekdoten-App',
      description: 'Flutter-App zum Entdecken und Hinzufügen von Anekdoten, mit flüssiger Navigation und Formular.',
    },
    rpgGame: {
      title: 'RPG mit Python + MongoDB',
      description: 'Konsolen-RPG mit Teams aus 3 Figuren, rundenbasierten Kämpfen und einer Rangliste in der Datenbank.',
    },
    datingApp: {
      title: 'Dating-App',
      description: 'Flutter-Dating-App mit Matching, Profilen, Like/Pass-Animationen und flüssiger Navigation.',
    },
    datingBackend: {
      title: 'Backend-API - Dating-App',
      description: 'TypeScript/Node.js-Backend der Dating-App mit REST-Routen, Authentifizierung und modularer Architektur.',
    },
    cobol: {
      title: 'Transaktionsverwaltung in COBOL',
      description: 'COBOL-Programm zur Verwaltung von Finanztransaktionen mit Konsolenmenü und sequenzieller Datei.',
    },
    cobolBatch: {
      title: 'Nächtlicher Bank-Batch (COBOL)',
      description: 'COBOL-Batch zur nächtlichen Kontoaktualisierung: Dateiabgleich, Prüfungen, Sollzinsen, Ablehnungen und ein ausgeglichener Kontrollbericht.',
    },
    cubeGame: {
      title: 'Cube Game (C# / WPF)',
      description: 'C#-WPF-Desktopanwendung mit Schichtenarchitektur (Core, Spiellogik, Oberfläche).',
    },
  },
}
