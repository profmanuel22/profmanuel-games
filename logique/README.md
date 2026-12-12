# Énigme logique · Léo découvre la France

[Ausprobieren](https://profmanuel22.github.io/profmanuel-games/logique/?region=carnac) · [A2-Station in Carnac](https://profmanuel22.github.io/profmanuel-games/bretagne/mission-09.html)

## Ein neues Rätsel erstellen

1. Kopiere `regions/carnac.json` in einen neuen, eindeutig benannten JSON-Datensatz, z. B. `regions/normandie.json`. IDs bestehen aus Kleinbuchstaben, Ziffern und Bindestrichen und beginnen mit einem Buchstaben. Der Schlüssel `person` ist für Personenreferenzen reserviert.
2. Ersetze die vier Personen und die drei Kategorien mit je vier unterschiedlichen Werten. Pro Kategorie wird jeder Wert genau einmal verwendet. In den Daten stehen auch Einleitung, optionale Vokabelhilfen, Porträts, Icons und Erfolgsmeldung.
3. Schreibe acht bis zwölf formale Hinweise. Die Aufgabe erzeugt den französischen Text aus denselben Regeln, die zur Berechnung dienen. `subject` bezeichnet die Person mit einem Wert, z. B. `La personne au musée`. `complement` passt hinter das Verb der Kategorie, z. B. `est` und `au musée`.
4. Trage unter `solution` optional die erwartete Zuordnung als Objekt `Personen-ID → Kategorie-ID → Wert-ID` ein. Die korrekte Lösung wird aus den Hinweisen berechnet. Ein eingetragenes Lösungsblatt wird zusätzlich mit dem Ergebnis verglichen.
5. Führe im Repository `node logique/verifier.mjs` aus. Die Prüfung umfasst alle JSON-Dateien in `regions/`. Fehler, widersprüchliche Hinweise und mehrere Lösungen führen zu einem Fehlerstatus. Im Browser wird dieselbe Prüfung vor jedem Spielstart ausgeführt.
6. Öffne auf GitHub Pages `logique/?region=normandie`. Für die Einbettung in eine Station lade `carnet-logique.css` und rufe `mountLogic(container, configUrl, { onSuccess, expectedGps })` aus `carnet-logique.mjs` auf.

Im Datensatz kann `gpsDigit` eine einzelne Ziffer als Zeichenkette sein. Ohne `gpsDigit` lässt sich dieselbe Aufgabe als freiwilliges Rätsel verwenden. Die Spieloberfläche zeigt bei jedem Versuch den Status pro Feld. Sie füllt keine Antworten aus.

| Regel | Eingabe | Bedeutung |
|---|---|---|
| `same` | `left`, `right` | Beide Bezeichnungen beziehen sich auf dieselbe Person. Rechts steht ein Kategoriewert. |
| `different` | `left`, Liste in `right` | Die Person links hat keinen der rechts angegebenen Werte. Diese Werte gehören derselben Kategorie an. Ergänze dort `negativeVerb`, etwa `n’est`. |
| `first` | `left`, `category` | Die Person links hat den kleinsten `order`-Wert. |
| `after` | `left`, `right`, `category` | Der `order`-Wert links ist größer. |
| `offset` | `left`, `right`, `category`, `hours` | Die Person links kommt genau so viele Stunden später. |

Eine Referenz besteht aus Gruppen- und Wert-ID, etwa `["person","anne"]` oder `["lieu","port"]`. Die Zeitregeln brauchen vier unterschiedliche numerische `order`-Werte und ein `orderVerb` wie `arrive`. Für `offset` entsprechen die Werte ganzen Stunden. Prüfe bei neuen Ortsnamen auch Artikel, Präposition und Satzbau, damit die automatisch gebildeten Sätze natürlich klingen.

Porträts werden relativ zur JSON-Datei angegeben. Für ein Einzelbild genügt `portrait.file`. Bei einem quadratischen Bildbogen aus vier Feldern geben `portrait.col` und `portrait.row` die Spalte und Zeile als 0 oder 1 an. Kategorien verwenden bei Bedarf `icon` mit `pin`, `clock` oder `bag`.

Die Berechnung prüft alle 13.824 Zuordnungen (24 mögliche Anordnungen pro Kategorie). Eine fehlende oder mehrdeutige Lösung kann damit nicht als spielbares Rätsel angezeigt werden.
