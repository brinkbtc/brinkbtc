# Auftrag für ChatGPT: brinkmensch.de

Stand der Prüfung: 23.12.2026. Fünf Aufträge, einzeln in ChatGPT einfügen. Auftrag 5 betrifft den Aufbau der Startseite und kann auch zuerst kommen. Nach jedem Auftrag die Vorschau ansehen, erst dann veröffentlichen.

## Auftrag 1: Buchung und Kontakt

```
Ändere auf brinkmensch.de nur die folgenden Punkte. Alle anderen Texte, Farben, Schriften und Abstände bleiben unverändert.

1. Buchungslink vereinheitlichen
Der Knopf „Gespräch buchen“ in der Kopfzeile und im mobilen Menü führt auf https://cal.com/fokusmensch. Alle anderen Knöpfe führen auf https://www.cal.eu/fokusmensch/kennenlernen. Setze überall https://www.cal.eu/fokusmensch/kennenlernen ein, auch im Artikel /impulse/delegieren-identitaet. Suche danach im gesamten Code nach „cal.com/fokusmensch“. Es darf keinen Treffer mehr geben.

2. Seite /unternehmen
Direkt unter dem Einleitungstext fehlt ein Buchungsknopf. Ergänze den roten Knopf „Erstgespräch buchen“ mit dem Hinweis „30 Minuten · kostenfrei“, gleiche Gestaltung wie auf /coaching-sparring.
Ersetze den Einleitungstext durch:
„Ein neues Team soll zusammenfinden, ein Konflikt kostet Kraft oder Ihre Führungskräfte sollen im Alltag sicherer entscheiden. Schildern Sie mir den Anlass, dann klären wir gemeinsam, welcher Rahmen dazu passt. Nach der Auftragsklärung haben Sie innerhalb weniger Tage ein Angebot.“

3. Seite /kontakt
Oben steht, dass ein Satz oft reicht, um ein Gespräch zu beginnen. Es fehlt eine Stelle, an der man diesen Satz loswird. Ergänze direkt unter dem Einleitungstext, noch vor dem dunklen Kasten, einen Knopf „In einem Satz schreiben“. Er öffnet eine E-Mail an fokus@brinkmensch.de mit
Betreff: Eine erste Frage
Text: „Guten Tag Herr Brink, bei uns geht es gerade um Folgendes: “
Kein Formular und keine Datenspeicherung einbauen.

Nenne mir am Ende jede geänderte Datei.
```

## Auftrag 2: Ladezeit

Die 14 Dateien aus dem Ordner `bilder` mit hochladen.

```
Ändere nur Technik und Ladezeit, keine Texte und keine Gestaltung.

1. Bilder austauschen
Ich lade 14 WebP-Dateien hoch. Sie heißen genauso wie die vorhandenen PNG- und JPG-Dateien, nur mit der Endung .webp. Ersetze in allen Seiten und Artikeln die alten Dateien durch die neuen. Die alten Dateien vorerst nicht löschen.
Erzeuge für jedes Bild zusätzlich eine Fassung mit 800 Pixel Breite und binde beide über srcset ein. Setze die tatsächliche Breite und Höhe. Bilder unterhalb des sichtbaren Bereichs bekommen loading="lazy".
Achtung bei /teamkonflikte-klaeren: konfliktdialog-sascha und konfliktdialog-team-und-fuehrung stecken in SVG-Grafiken mit Ausschnitten (clipPath). Dort nur den Dateinamen in href ändern. Breite, Höhe und Koordinaten müssen bleiben, sonst verrutschen die Figuren.

2. Blog beschleunigen
Die Seiten /impulse und /impulse/... brauchen 1,7 bis 3 Sekunden, bis der Server antwortet. Die übrigen Seiten meist 0,2 bis 0,4 Sekunden. Finde die Ursache, vermutlich werden die Artikel bei jedem Aufruf neu aus der Datenbank geladen. Speichere die fertigen Artikel zwischen oder erzeuge sie vorab. Beim Veröffentlichen oder Ändern eines Artikels muss die Seite sofort aktualisiert werden. Ziel: unter 0,5 Sekunden.

3. Zwischenspeicher im Browser
Dateien unter /assets/ mit Prüfsumme im Namen und Dateien unter /fonts/ bekommen „Cache-Control: public, max-age=31536000, immutable“. Wenn die Plattform das nicht zulässt, sag es mir und lass es weg.

Miss die Antwortzeiten vorher und nachher und nenne mir die Werte.
```

## Auftrag 3: Texte und Lesbarkeit

```
Ersetze auf brinkmensch.de genau diese Texte. Sonst nichts umformulieren.

Startseite, unter der Hauptüberschrift
Alt: „Ich begleite Unternehmen dabei, ihre Führungskräfte und Teams zu stärken. Mit Formaten, die nicht im Seminarraum enden, sondern im Alltag tragen.“
Neu: „Ich arbeite mit Führungskräften und Teams daran, einander besser zu verstehen und Vereinbarungen zu treffen, die auch am Montag noch gelten. Seit 2001, in Hamburg und deutschlandweit.“

Startseite, unter „Kommt Ihnen davon etwas bekannt vor?“
Alt: „Genau da setze ich an. Nicht mit noch einem Seminar, sondern mit dem, was zwischen den Menschen passiert.“
Neu: „Mich interessiert, was dabei zwischen den Menschen passiert. Dort fange ich an.“

Startseite, Abschnitt „Arbeit ist Lebenszeit“
Alt: „Wirtschaftlicher Erfolg schafft die Grundlage dafür. Wirtschaftlicher Erfolg und gute Zusammenarbeit sind für mich kein Widerspruch.“
Neu: „Wirtschaftlicher Erfolg schafft die Grundlage dafür, beides gehört für mich zusammen.“

Artikel Jahresgespräche am Jahreswechsel, nur Angaben für Google
Seitentitel: „Jahresgespräche: Warum einmal im Jahr nicht reicht | br!nk“
Beschreibung: „Jahresgespräche stehen an, und mancher seufzt schon vor dem ersten Termin. Warum einmal im Jahr nicht reicht und wie Sie auch jetzt noch neu anfangen können.“

Begriff vereinheitlichen
Mein Kernbegriff heißt „Gebrauchsanleitung“. In diesen Seiten steht noch „Gebrauchsanweisung“: /impulse/wen-haben-sie-noch-nicht-gefragt, /impulse/welche-rolle-haben-sie-hier-eigentlich, /impulse/id37-lebensmotive-in-der-teamentwicklung und die Artikelvorschau auf /coaching-sparring. Ersetze das Wort samt passender Beugung. Wörtliche Zitate anderer nicht ändern.

Übungsseiten zum Buch
Die Seite /buch-uebungen ist von keiner anderen Seite aus verlinkt. Ergänze im Fußbereich in der Spalte „Impulse“ den Link „Übungen zum Buch“.

Lesbarkeit
Die hellgraue Schrift rgb(120,129,138) ist auf dem hellen Grund zu schwach. Sie steht im Fußbereich und bei den Namen unter Kundenstimmen. Setze sie auf #5B544D. Hebe außerdem alle Texte unter 13 Pixel auf 14 Pixel an, vor allem den Hinweis „30 Minuten · kostenfrei“ und die Namen unter Kundenstimmen. Kleine Etiketten in Großbuchstaben auf 12 Pixel. Prüfe danach die Ansicht mit 393 Pixel Breite, nichts darf überlaufen.
```

## Auftrag 4: Fremde Adressen

```
Drei Arbeitsblätter und die 90-Tage-Demo öffnen sich auf Adressen, die auf fokusmensch.chatgpt.site enden. Verlinkt sind sie auf /unternehmen, /werkzeugkasten und im Artikel /impulse/fuehrungsaufgaben-heute-und-morgen.
Wer im Unternehmen einen Link prüft, soll dort brinkmensch.de lesen. Hole die Inhalte als normale Unterseiten auf brinkmensch.de:
/werkzeugkasten/fuehrungsradar
/werkzeugkasten/schwieriges-gespraech
/werkzeugkasten/feedback-geben
/unternehmen/90-tage-demo
Kopfzeile und Fußbereich wie auf der übrigen Website. Links anpassen und die neuen Seiten in die Sitemap aufnehmen. Wenn du auf ein Projekt keinen Zugriff hast, sag mir, welche Dateien du brauchst.
```

## Auftrag 5: Reihenfolge der Startseite

Das Bild `startseite-neu-iphone.png` mit hochladen.

```
Ordne die Abschnitte der Startseite neu. Ich lade ein Bild hoch, das zeigt, wie es aussehen soll. Inhalte, Schriften, Farben und Abstände der Abschnitte bleiben gleich, nur die Reihenfolge ändert sich.

Neue Reihenfolge:
1. Einstieg „Menschen sind nicht schwierig“ (home-hero)
2. Auftraggeber (home-clients)
3. „Kommt Ihnen davon etwas bekannt vor?“ (home-observations)
4. Für Unternehmen & HR (home-company)
5. Für Führungskräfte mit dem Zitat von Steffen Kraft (home-leaders)
6. Über mich, „Arbeit ist Lebenszeit“ (home-personal)
7. Stimmen aus der Praxis (home-testimonials)
8. So arbeite ich, „Haltung vor Methode“ (approach-section)
9. „Jeder Mensch hat eine Gebrauchsanleitung“ (home-manual)
10. Abschluss „Ein guter erster Schritt“ (closing-cta)

Dazu zwei Änderungen an Knöpfen:
- „Eigene Gebrauchsanleitung beginnen“: nicht mehr rot gefüllt, sondern transparent mit dunklem Rand und dunkler Schrift (#242629). Rot gefüllt ist auf der Startseite nur noch „Erstgespräch buchen“.
- Abschnitt Für Unternehmen & HR: Ergänze am Ende, vor dem Link „Ablauf und Rahmen für Unternehmen“, den roten Knopf „Erstgespräch buchen“ mit dem Link https://www.cal.eu/fokusmensch/kennenlernen.

Die Sprungmarken #leistungen und #fuer-fuehrungskraefte müssen weiter funktionieren. Ändere die Reihenfolge im Code selbst, nicht nur per CSS, damit sie auch für Vorleseprogramme und Google stimmt. Prüfe die Ansicht mit 393 und 1440 Pixel Breite.
```
