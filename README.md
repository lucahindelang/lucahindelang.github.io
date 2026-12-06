# luca.hindelang – Website

Statische Portfolio-Website (HTML/CSS/JS, kein Build-Schritt) für **GitHub Pages**.

## Lokal testen
VS Code → Rechtsklick auf `index.html` → **Open with Live Server**
(oder: `python -m http.server 5500` im Projektordner).

## Struktur
```
index.html                Home
cv/                       Qualifikationen & Stärken
work/                     Übersicht
  general/                Tools & Anwendungen (Browser-Rechner, weitere Repos)
  c_cpp/                  C/C++ Funktionen (Binär & Arrays)
  python/                 StepCounter, CurrencyExchange
  autodesk_fusion/        SteamEngine
  html_css_js/            GuessingGame, SnakeGame, EasingBall
contact/ dataprivacy/ legalnotice/
404.html                  leitet alte Google-Sites-URLs um
assets/css/style.css      gesamtes Styling
assets/js/main.js         Header, Footer, Navigation, Konfiguration (SITE)
assets/img/               profile.jpg, favicon.svg
```

## Englische Version
- Unter `en/` liegt jede Seite noch einmal auf Englisch – gleiche Ordnerstruktur, `<html lang="en">`, `data-root` eine Ebene tiefer.
- Header, Footer, Buttons und der Sprachumschalter (DE/EN) kommen aus `main.js` (Objekt `T`), abhängig vom `lang`-Attribut.
- Bei Textänderungen immer **beide** Sprachversionen anpassen. Jede Seite verweist per `hreflang` auf ihr Gegenstück.

## Anpassen
- **Links / E-Mail / LinkedIn / CV-PDF**: `SITE` oben in `assets/js/main.js`.
- **Header & Footer**: werden per JS auf jeder Seite eingefügt – nur in `main.js` ändern.
- **Profilbild**: `assets/img/profile.jpg` (quadratisch, ~600×600). Fehlt es, erscheint das Logo.

## Datenschutz / keine sensiblen Daten
- Keine Cookies, kein Tracking, keine Google Fonts, keine externen Skripte.
- E-Mail wird erst im Browser zusammengesetzt (Spam-Schutz).
- Impressum ohne Straßenadresse (§ 25 Abs. 5 MedienG: Name + Wohnort).
- Live-Vorschauen (iframes) laden erst nach Klick.
- Alles, was privat bleiben soll, in `private/` ablegen – ist in `.gitignore`.

## Veröffentlichen (GitHub Pages)
1. Repo anlegen (z. B. `lucahindelang.github.io` für die Root-Domain) und pushen.
2. Settings → Pages → Branch `main` / `root`.
3. Eigene Domain: Datei `CNAME` mit `www.lucahindelang.com` anlegen und DNS
   (CNAME `www` → `lucahindelang.github.io`) beim Domain-Anbieter setzen.

## Lebenslauf (LaTeX)
- Quellen: `cv/src/CV_de.tex` (mit Foto), `cv/src/CV_en.tex` (ohne Foto), Layout in `cv/src/cv-style.tex`.
- Bauen: `powershell -File cv/build.ps1` → PDFs landen in `assets/docs/` und sind auf der CV-Seite verlinkt.
- Benötigt MiKTeX/TeX Live (pdflatex, Pakete: lato, sourcecodepro, fontawesome5, titlesec, enumitem, tikz).

## Cache / Versionsnummer
CSS und JS werden mit `?v=JJJJMMTTHHMM` eingebunden, damit Änderungen sofort bei allen Besuchern ankommen.
Nach Änderungen an `style.css` oder `main.js` die Nummer in allen HTML-Dateien erhöhen (Suchen & Ersetzen).
