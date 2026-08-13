# st_frontend Design System

Verbindliche Grundlage für alle neuen Seiten und Dashboards. Abgeleitet aus
den bestehenden Tokens in `src/app/globals.css`, `components.json` und den
shadcn/ui-Komponenten unter `src/components/ui/*` — verfeinert, nicht neu
erfunden.

Eine lebende Referenzseite mit allen Elementen aus diesem Dokument liegt
unter der Route **`/design-system`** (`src/app/design-system/page.tsx`).
Sie ist reine Anschauungsseite, kein produktiver Screen.

> **Hinweis zum Geltungsbereich:** `src/app/globals.css` wurde bewusst
> **nicht** verändert — die Tokens dort treiben aktuell 704 `rounded-*`-
> Verwendungen über 119 bestehende Dateien (Admin/Teacher/Student/Auth/
> Marketing) an. Dieses Dokument beschreibt die Zielwerte für **neue**
> Seiten; die Style-Guide-Seite implementiert sie über einen scoped
> Token-Layer (`src/app/design-system/tokens.css`), ohne das
> Erscheinungsbild bestehender Seiten zu verändern.

---

## 1. Farben

### Prinzip

**Nur Primärfarbe + neutrale Grautöne.** Keine zusätzliche Akzent-/
Sekundärfarbe. Die im Repo vorhandene `--secondary: #ff8a00` (Orange) wird
im Design System **nicht** übernommen — `secondary` wird stattdessen auf
den neutralen `muted`-Ton gemappt.

Für Status-Anzeigen (Badges, Alerts) kommt zusätzlich eine kleine
Semantik-Farbebene dazu (success/warning/info) — das sind funktionale
Statusfarben, keine Marken-Akzentfarben, und stehen nicht im Widerspruch
zur "nur Primär + Neutral"-Regel.

### Primärfarbe

| Token | Light | Dark |
|---|---|---|
| `--primary` | `rgb(0, 42, 200)` | `rgb(0, 42, 200)` (unverändert) |
| `--primary-foreground` | `oklch(0.985 0 0)` (fast weiß) | `oklch(0.985 0 0)` (fast weiß) |

**Korrektur gegenüber dem Original-Repo:** Im bestehenden `globals.css` ist
`--primary-foreground` im Dark Mode auf `oklch(0.205 0 0)` (fast schwarz)
gesetzt — das ergibt schlechten Kontrast auf der kräftigen blauen
Primärfarbe. Im Design System wird `--primary-foreground` in beiden
Themes einheitlich auf fast-weiß gesetzt.

Verwendung: Haupt-Call-to-Action (Button `default`), aktive/ausgewählte
Zustände, Fokus auf Checkbox/Switch, Links, Selection-Highlight.

### Neutrale Skala (Grau, ohne Farbstich — `oklch(... 0 0)`)

| Token | Light | Dark | Verwendung |
|---|---|---|---|
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` | Seitenhintergrund |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Standard-Textfarbe |
| `--card` / `--card-foreground` | `oklch(1 0 0)` / `oklch(0.145 0 0)` | `oklch(0.205 0 0)` / `oklch(0.985 0 0)` | Card-Hintergrund |
| `--popover` / `--popover-foreground` | wie `--card` | wie `--card` | Dialog/Popover/Select/Dropdown |
| `--muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Dezente Flächen, Skeleton |
| `--muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` | Sekundärer/gedimmter Text |
| `--accent` / `--accent-foreground` | `oklch(0.97 0 0)` / `oklch(0.205 0 0)` | `oklch(0.269 0 0)` / `oklch(0.985 0 0)` | Hover-/Fokus-Flächen (Dropdown-Item, Ghost-Button-Hover) |
| `--border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | Rahmen, Trennlinien |
| `--input` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` | Rahmen von Formularfeldern |
| `--ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | Fokus-Ring (Basis, i.d.R. mit `--ring/50`) |

### Secondary (neutral, keine Akzentfarbe)

| Token | Wert |
|---|---|
| `--secondary` | `= var(--muted)` (statt `#ff8a00`) |
| `--secondary-foreground` | `= var(--foreground)` |

### Semantik-/Statusfarben (nur Badges & Alerts)

| Token | Light | Dark | Verwendung |
|---|---|---|---|
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | Fehler, destruktive Aktionen (aus dem Original-Repo übernommen) |
| `--success` | `oklch(0.6 0.16 145)` | `oklch(0.72 0.17 145)` | Erfolgreich, aktiv, bestätigt |
| `--warning` | `oklch(0.75 0.17 70)` | `oklch(0.82 0.16 80)` | Ausstehend, Achtung |
| `--info` | `= var(--primary)` | `= var(--primary)` | Neutrale Info-Hinweise |

**Regel:** Diese vier Statusfarben werden ausschließlich für
Status-Badges/Alerts verwendet — nie als zusätzliche Button- oder
Marken-Akzentfarbe.

### Chart- und Sidebar-Tokens

Die im Repo vorhandenen `--chart-1..5` und `--sidebar-*` Tokens bleiben
unverändert bestehen (für Diagramme bzw. eine mögliche Sidebar-Navigation)
und sind nicht Teil der Kernpalette dieses Dokuments.

---

## 2. Typografie

- **Schriftfamilien:** `--font-sans` → Geist Sans, `--font-mono` → Geist
  Mono (Tailwind-Theme-Variablen `--font-sans` / `--font-mono` in
  `globals.css`). **Beobachtung:** Im aktuellen Repo wird Geist aktuell
  nirgends über `next/font` geladen (`layout.tsx` importiert keinen Font),
  wodurch `--font-geist-sans`/`--font-geist-mono` unbelegt bleiben und der
  Browser auf die System-Sans-Schrift zurückfällt. Für neue Seiten sollte
  Geist über `next/font/google` (`Geist`, `Geist_Mono`) geladen werden,
  damit die Typografie wie vorgesehen greift.

### Skala (Tailwind-Standardwerte)

| Klasse | Größe / Zeilenhöhe | Verwendung |
|---|---|---|
| `text-4xl` | 36px / 40px | Seiten-Haupttitel (H1) |
| `text-3xl` | 30px / 36px | Abschnittstitel |
| `text-2xl` | 24px / 32px | Card-/Section-Überschriften |
| `text-xl` | 20px / 28px | Dialog-Titel, Unterüberschriften |
| `text-lg` | 18px / 28px | Hervorgehobener Text |
| `text-base` | 16px / 24px | Standard-Fließtext, Formularfelder |
| `text-sm` | 14px / 20px | Button-/Label-Text, Beschreibungstext |
| `text-xs` | 12px / 16px | Meta-Informationen, Badges, Select-Labels |

### Schriftschnitte

| Gewicht | Verwendung |
|---|---|
| `font-normal` (400) | Fließtext |
| `font-medium` (500) | Buttons, Labels, Tabs, Select-Trigger |
| `font-semibold` (600) | Card-/Dialog-/Alert-Titel, H1–H3 |

---

## 3. Abstände / Spacing

Tailwind-Standardskala, Basiseinheit `--spacing: 0.25rem` (4px):

| Token | Wert |
|---|---|
| `spacing-1` | 4px |
| `spacing-2` | 8px |
| `spacing-3` | 12px |
| `spacing-4` | 16px |
| `spacing-5` | 20px |
| `spacing-6` | 24px |
| `spacing-8` | 32px |
| `spacing-10` | 40px |
| `spacing-12` | 48px |
| `spacing-16` | 64px |

### Wiederkehrende Komponenten-Abstände (aus den bestehenden UI-Komponenten)

| Komponente | Muster |
|---|---|
| Card | `py-6`, Header/Content/Footer `px-6`, `gap-6` |
| Dialog | `p-6`, `gap-4` |
| Sheet | Header/Footer `p-4`, `gap-4` (Content), `gap-1.5`/`gap-2` |
| Button (default) | `h-9 px-4 py-2` |
| Button (sm) | `h-8 px-3` |
| Button (lg) | `h-10 px-6` |
| Input / Select-Trigger | `h-9 px-3 py-1`–`py-2` |
| Badge | `px-2 py-0.5` |

---

## 4. Radius

**Regel: `border-radius = 0` überall.** Komplett eckiges Design, unabhängig
vom `--radius`-Wert im Original-Repo (dort `0.625rem`).

```css
--radius: 0rem;
--radius-xs: 0rem;
--radius-sm: 0rem;
--radius-md: 0rem;
--radius-lg: 0rem;
--radius-xl: 0rem;
--radius-2xl: 0rem;
--radius-3xl: 0rem;
```

Das deckt alle `rounded-{xs,sm,md,lg,xl,2xl,3xl}`-Utilities ab, die in den
UI-Komponenten via `--theme inline` auf diese Variablen zurückgreifen
(Button, Card, Input, Select, Dialog, Sheet, Tabs, Alert, Textarea, Popover,
Tooltip, Skeleton, …).

**Ausnahme — literale `rounded-full`/`rounded-[..]`-Klassen:** Ein paar
Komponenten setzen ihren Radius nicht über die Theme-Variable, sondern
hart im Klassennamen (`rounded-full` bei Badge/Avatar/Switch,
`rounded-[4px]` bei Checkbox). Diese werden pro Verwendung explizit auf
`rounded-none` überschrieben (via `className`, dank `tailwind-merge`
konfliktfrei), **mit einer bewussten Ausnahme:** der innere Switch-Thumb
(der bewegliche "Knopf") bleibt rund, weil er als Root-fremdes,
nicht-parametrisierbares Kindelement der Komponente gerendert wird und ein
eckiger Toggle-Knopf als Bedienelement schwerer lesbar wäre. Für neue,
eigene Komponenten gilt weiterhin konsequent: **0 Radius, keine Ausnahme.**

---

## 5. Schatten

Unverändert aus den Tailwind-Standardwerten übernommen (im Repo nicht neu
definiert):

| Klasse | Wert | Verwendung |
|---|---|---|
| `shadow-xs` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | Button, Input, Select-Trigger, Switch, Checkbox |
| `shadow-sm` | `0 1px 3px rgb(0 0 0/.1), 0 1px 2px -1px rgb(0 0 0/.1)` | Card, aktiver Tab |
| `shadow-md` | `0 4px 6px -1px rgb(0 0 0/.1), 0 2px 4px -2px rgb(0 0 0/.1)` | Select-/Dropdown-/Popover-Content |
| `shadow-lg` | `0 10px 15px -3px rgb(0 0 0/.1), 0 4px 6px -4px rgb(0 0 0/.1)` | Dialog, Sheet |

---

## 6. Animationen &amp; Übergänge

| Utility / Keyframe | Dauer | Verwendung |
|---|---|---|
| `transition-all` / `transition-colors` | 150ms (Tailwind-Default) | Button-, Badge-, Link-Hover |
| `transition-[color,box-shadow]` | 150ms | Input, Select, Textarea, Tabs (Fokus/Hover) |
| `transition-opacity` | 150ms | Dialog/Sheet Close-Button |
| `transition-shadow` | 150ms | Checkbox |
| `transition-transform` | 150ms | Switch-Thumb |
| `data-[state=open]:animate-in` + `fade-in-0 zoom-in-95` | 200ms (`duration-200`) | Dialog-, Popover-, Select-, Tooltip-Content |
| `data-[state=open]:animate-in` + `slide-in-from-*` | 500ms öffnen / 300ms schließen | Sheet (`side="top\|bottom\|left\|right"`) |
| `animate-spin` | kontinuierlich | Spinner (Loading) |
| `animate-pulse` | kontinuierlich | Skeleton (Ladezustand) |
| `--animate-marquee` / `--animate-marquee-vertical` | `var(--duration)` (Default 40s), linear, infinite | Marquee-Komponente (`src/registry/magicui/marquee.tsx`), Keyframes in `globals.css` |

Marquee-Keyframes (unverändert aus `globals.css`):

```css
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(calc(-100% - var(--gap))); }
}
@keyframes marquee-vertical {
  from { transform: translateY(0); }
  to   { transform: translateY(calc(-100% - var(--gap))); }
}
```

---

## 7. Komponenten-Konventionen

### Buttons (`src/components/ui/button.tsx`)

| Variante | Wann verwenden |
|---|---|
| `default` | Primäre Aktion pro View/Dialog (max. 1 pro Kontext) |
| `secondary` | Sekundäre Aktion neben einem `default`-Button (neutral, kein Farbwechsel) |
| `outline` | Alternative/neutrale Aktion, z.B. "Abbrechen" |
| `ghost` | Aktionen in Toolbars/Tabellen/Listen ohne visuelles Gewicht |
| `destructive` | Löschen/Widerrufen — immer mit Bestätigung (Dialog) kombinieren |
| `link` | Inline-Navigation, sieht aus wie ein Textlink |

Größen: `sm` (kompakte UIs, Tabellen), `default` (Standard), `lg`
(prominente CTAs), `icon`/`icon-sm`/`icon-lg` (reine Icon-Buttons, immer
mit `aria-label`).

### Badges (`src/components/ui/badge.tsx`)

| Variante | Wann verwenden |
|---|---|
| `default` | Primärer/neutraler Status-Hinweis |
| `secondary` / `outline` | Neutrale, niedrigschwellige Tags/Labels |
| `destructive` | Fehler-/Abgelehnt-/Storniert-Status |
| Success (`--success`) | Aktiv, bestätigt, abgeschlossen |
| Warning (`--warning`) | Ausstehend, in Prüfung |
| Info (`--info`) | Neutraler Hinweis (nutzt Primärfarbe) |

### Cards

Container für gruppierte Inhalte (Dashboard-Kacheln, Listeneinträge,
Übersichten). `CardHeader` + `CardTitle`/`CardDescription` für den Kontext,
`CardAction` für eine Kopfzeilen-Aktion (z.B. Status-Badge), `CardFooter`
für Aktionen.

### Formularfelder

`Input`/`Textarea`/`Select` teilen sich Höhe (`h-9`), Rahmenfarbe
(`--input`) und `shadow-xs`. Fehlerzustand über `aria-invalid` (rendert
automatisch `--destructive`-Rahmen/-Ring). Immer mit `Label` (via
`htmlFor`/`id`) verknüpfen.

### Dialoge, Sheets, Popover, Tooltip

- **Dialog:** modale Aktionen, die einen Fokus-Trap brauchen (Bestätigen,
  Formular, Detailansicht).
- **Sheet:** modale Seitenpanels (Filter, Detail-Editor, mobile Navigation).
- **Popover:** nicht-modaler Kontext-Inhalt (z.B. Datumsauswahl, kurze
  Zusatzinfos).
- **Tooltip:** einzeiliger Hinweistext bei Hover/Fokus, kein interaktiver
  Inhalt.

### Tabs

Für gleichrangige Ansichten innerhalb eines Screens (nicht für
Seiten-Navigation — dafür Sidebar/Topnav verwenden).

### Alerts

`default` für Hinweise, `destructive` für Fehler. Immer mit `AlertTitle` +
`AlertDescription`, optional Icon.

---

## 8. Technische Umsetzung der Referenzseite

Die Route `/design-system` demonstriert alle Werte aus diesem Dokument,
ohne `globals.css` zu verändern:

- `src/app/design-system/tokens.css` definiert die Token-Overrides (Radius
  0, Secondary→Neutral, Primary-Foreground-Fix, Statusfarben) scoped auf
  `body.ds-scope`.
- `src/app/design-system/page.tsx` togglet `ds-scope` (beim Mounten) und
  `dark` (per Umschalter) direkt auf `<body>` — nicht auf einem
  Wrapper-`<div>` — weil Radix-Portale (Dialog/Sheet/Select/Popover/
  Tooltip) ihren Inhalt als direktes Kind von `<body>` rendern und sonst
  außerhalb des Scopes lägen.

Für produktive neue Seiten sollten diese Token-Werte perspektivisch in
`globals.css` überführt werden (in Abstimmung mit einer bewussten
Migration der 119 bestehenden Dateien) statt dauerhaft als Parallel-Layer
zu existieren.
