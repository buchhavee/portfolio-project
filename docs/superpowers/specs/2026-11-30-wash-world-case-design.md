# Design: Wash World-casen og case-skabelonen med blokke

Status: udkast 30. november 2026. Venter på din godkendelse. Ikke bygget endnu.

Markering: **[Dig]** er noget, du har besluttet, eller som står i briefen eller Figma. **[Forslag]** er mit valg, som du kan rette. **[Bygger]** er overladt til den, der bygger det.

## Formål

Wash World er den første rigtige case. Den skal vise recruiters og udviklere hele UX-processen, fra research til test, og ikke kun skærmbilleder **[Dig, briefen]**. Siden bygges som en skabelon, hvor alt indhold kommer fra datafilen. Så kan de næste cases bruge den uden kodeændringer **[Dig]**.

Kilder: briefen "Wash World case page" (30/11) og Figma 54:802. Strukturen er inspireret af offmenu.design/work/flex.

## Omfang

**Trin 1, dette dokument [Dig]:** data, layout, billeder og responsivt design. Siden er statisk og færdig uden animation.

**Trin 2 [Dig]:** animationerne fra briefens afsnit 5, først med briefens tal. Derefter kan du justere dem i en prototype med skydere **[Forslag]**. Trin 2 får sin egen korte spec.

**Ikke med:**
- **Coveret ændres ikke [Dig].** Det starter under logoet, titlen står under billedet, og overgangen fra cirkel eller kort er uændret. Figmas cover med titlen på billedet er en fejl i designet. Derfor er briefens cover-animation (skalering 1,06 → 1 og titlen ind linje for linje) heller ikke med, for overgangen styrer allerede coverets ankomst.
- **Ruten forbliver `/projects/[slug]` [Dig],** ikke `/work/wash-world`.
- **Knappen "See full process" er skjult**, indtil du siger andet **[Dig, briefen]**.
- Ingen `<title>` pr. projekt. Den er udskudt fra PR #11, og det gælder fortsat **[Forslag]**.

**Må ikke ske:**
- Pladsholder-tekst som "[3]" eller et dødt link når ud på siden.
- Billeder giver layout-skift, eller siden scroller vandret ved nogen bredde.
- Overgangen fra cirkel eller kort til cover holder op med at virke for Wash World eller de andre projekter.
- Dine egne ændringer, der ikke er committet (orbit snap-top i `lib/`, `hooks/`, `globals.css` og `data/projects.ts`), bliver ændret eller kommer med i mine commits.

## Mapper til billeder [Dig]

Hvert projekt får sin egen mappe: `public/images/projects/<slug>/<billede>`.

- De fem kortbilleder flyttes ind i deres mappe som `cover.webp`. Det gælder `cc-design`, `wash-world`, `kc-wine`, `appstract` og `9tseven` (det nuværende `9t7.webp`) **[Forslag]**. Navnet `cover` passer, fordi billedet både er kort og case-cover. Wash Worlds `cover.webp` er beton-mockuppen, så briefens `hero.jpg` findes allerede.
- Wash Worlds skærme og wireframes får briefens navne (`home-signed-in.png`, `wf-home.png` osv.).
- Billederne hentes fra Figma 54:802 via `get_design_context`, som giver de originale billedfyld. De gemmes som PNG i fuld opløsning (mindst 3x af størrelsen i Figma), og `next/image` leverer selv WebP/AVIF **[Forslag]**. Hvis Figma kun har lavere opløsning, siger jeg det i stedet for at opskalere.

## Data

### Felter på `Project` [Dig, briefen; navne er Forslag]

Nye felter, alle valgfrie, så de andre projekter ikke skal ændres:

- `details?: { label, value, href? }[]` er Details-listen præcis som skrevet. Uden den bruges den nuværende `detailRows()`.
- `tags?: string[]` er tags under Details (Wash World: metoder). Uden dem vises `tech` som i dag.
- `next?: string[]` er slugs til "Want to see more?". Wash World har `["kc-wine", "appstract"]`. Uden feltet vises de næste to i rækkefølgen, som i dag.
- `blocks?: Block[]` er indholdet efter "What I did". Det erstatter `chapters`.

`did` beholdes som "What I did" **[Forslag]**. `palette` bliver et lille objekt i datafilen til Wash Worlds farver (`#E2F4EA`, `#06C167`, `#111111`) i stedet for globale tokens **[Dig, briefen]**. Grå kort bruger `--color-bg-muted` frem for `#ECECEA`, fordi de er næsten ens, og tokenet følger dark mode **[Forslag]**.

### Blokkene

En flad liste. Hver blok har en `type` og egen komponent **[Forslag: flad liste i stedet for kapitler med blokke i, fordi et kapitel bare er en `text`-blok efterfulgt af andre]**.

| Type | Indhold | Ser sådan ud |
|---|---|---|
| `text` | `label`, `text` | Lille label (Body/S, sekundær) + afsnit i H3, maks. ~768 px |
| `statement` | `label`, `text`, `support` | Label + H1 (maks. ~1100 px) + Body/L sekundær (maks. ~640 px) |
| `gallery` | `rows: { cards: { grow, fill, items }[] }[]`, `tall?` | Rækker af afrundede kort. `grow` er kortets bredde i Figma, brugt som flex-vægt. `tall` giver 600 px i stedet for 560 |
| `list` | `label`, `rows: string[][]`, `aside?` | Hårstregsrækker: kolonne 1 Body/S sekundær, 2 H3, 3 Body/M sekundær. `aside` gør kolonne 3 til Body/S, højrestillet (customer journey) |
| `decisions` | `items: { title, text, fill, items }[]` | Nummereret tekst til venstre, kort med to telefoner til højre |
| `swatches` | `items: { name, hex, use }[]` | Fem farvekort. Hvid får en hårstreg |
| `contrast` | `sample`, `background`, `items: { color, caption }[]`, `note` | To kort med en rigtig HTML-knap ("BESTIL VASK"), ingen billeder, og noten om Gilroy under dem |
| `stats` | `items: { value, text, fill? }[]` | Tre kort med tal i Display/L + tekst |
| `buttons` | `items: { label, href?, primary? }[]` | Knapper i rækken. Uden `href` skjules knappen, og uden knapper skjules hele blokken |

Ting i et kort (`items`):
- `{ kind: "phone", src, alt }`: en flad skærm 402:874, hjørner 44/874 af højden (`border-radius: 10.95% / 5.03%`), indre streg `rgba(0,0,0,.08)` og skygge `0 24px 48px -8px rgba(0,0,0,.12)`. Komponenten hedder `PhoneScreen` **[Dig]**.
- `{ kind: "wireframe", src, alt }`: 300:620, hjørner 12 % af bredden og skygge `0 16px 40px -8px rgba(0,0,0,.08)` **[Dig]**.
- `{ kind: "colors", colors: [hex, weight][] }`: brand-strimlen. Vægtene er højderne fra Figma (196/84/112/84/84).
- `{ kind: "mockup", mockup }` og `{ kind: "image", src, alt }`: de nuværende pladsholdere (Artwork og billeder), så de andre projekter kan flyttes over.

Telefoner og wireframes fylder ~82 % af kortets højde og er centreret. Bredden følger af formatet, så der ikke kommer layout-skift.

### Pladsholder-projekterne [Forslag]

`draft.chapters` bliver til `draft.blocks`: hvert gammelt kapitel bliver én `text`-blok (titlen som label) plus én `gallery` med de samme farver og mockups. Kodeudsnittet i "Build" bliver en `code`-blok, så det ikke forsvinder. Det er en tiende type, som Wash World ikke bruger, og `<pre>` flyttes bare fra CaseChapters. Knapperne "View live site / View code on GitHub" bliver en `buttons`-blok bygget af `live`/`code`, så de opfører sig som i dag.

### Åbne felter [Dig: skjul indtil du sender dem]

- **Timeframe** viser "2026".
- **Team** og **Prototype** er udeladt af `details`.
- **"View prototype"** har ingen `href`, så knappen er skjult.

Når du sender tekst og link, er det én linje hver i datafilen.

## Siden

Rækkefølgen er uændret i `app/projects/[slug]/page.tsx`: ProjectCover → CaseDetails → CaseScope → blokkene → CaseMore. `CaseChapters` erstattes af en komponent, der render blokkene (`CaseBlocks`) **[Forslag]**.

Mål og afstande (desktop 1440):
- **Tekst** er rykket 112 px ind (`xl:px-28`, som Details i dag). Gallerier er rykket 24 px ind med 16 px mellemrum.
- Der er 160 px over hver label og 64 px fra en tekst til galleriet efter den **[Dig]**. På mobil bliver det cirka 64 px og 24 px **[Bygger]**.
- **Details:** label til venstre i sekundær farve og værdi højrestillet. Det findes allerede.

Wash Worlds indhold og tekster står ordret i briefens afsnit 2.2 til 2.12 og i Figma 54:802. Alle billeder får en engelsk alt-tekst, der beskriver skærmen **[Dig]**.

## Responsivt [Dig, briefen]

- **≥1024 px (lg):** som Figma.
- **768 til 1023 px:**
  - Gallerierne har 2 kolonner. Et kort med to ting fylder hele rækken.
  - Beslutningerne stables med teksten over kortet.
  - Tallene står i 3 kolonner med mindre tal.
- **Under 768 px:**
  - Én kolonne med 16 px margen.
  - Lister stables (label, titel, tekst).
  - Kort med telefoner er 440 px høje.
  - Farvekortene scroller vandret i deres egen boks.
  - Brand-strimlen bliver en vandret stribe på ~120 px **[Forslag]**.

## Test og færdig

- **En ny test i `data/projects.test.mjs`:** alle billeder i data findes i `public/` og har alt-tekst, og `next` peger på rigtige slugs **[Forslag]**. Det fanger stier, der går i stykker, når billederne flyttes.
- **Færdig, når:**
  - Siden svarer til Figma 54:802 ved 1440 (undtagen coveret) og virker ved 390.
  - Der er ingen vandret scroll, og fokus kan ses på alle links og knapper.
  - Lighthouse Accessibility er ≥ 95, og billeder giver ikke layout-skift.
  - Pladsholder-projekterne virker stadig på samme skabelon, og overgangen virker.
- **Tjekkes i:** Chrome headless ved 1440 og 390. Safari og en rigtig telefon kan jeg ikke tjekke herfra.

## Tilgange

1. **Blokke i datafilen, én komponent pr. type (valgt).** Det er briefens model, og de andre cases kan genbruge den.
2. En håndskrevet side kun til Wash World. Den er hurtigere, men kan ikke genbruges, og det er netop det, briefen beder om.
3. MDX pr. projekt. Det kræver en ny afhængighed, og briefen siger datafil.

## Overladt til den, der bygger

Navne på komponenter og filer, præcise Tailwind-klasser og hvordan `grow` bliver til kolonner under lg. Det samme gælder afstande på mobil og tablet, hvor Figma ikke viser noget.
