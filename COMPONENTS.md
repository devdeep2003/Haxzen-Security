# Haxzen component guide

This document is the maintenance record for the website UI. It lists every component that exists today, where it is used, and what is still planned. Update this file when a component is added, reused on a new page, or connected to the database.

The project is a Next.js App Router site. Shared UI lives in `components/`. Page routes live in `app/`. The navbar and footer are mounted once in `app/layout.tsx`, so they appear on every page.

## Status

| Page | Route | Status |
| --- | --- | --- |
| Home | `/` | Built from the Home screenshots |
| Web App Pentesting | `/web-app-pentesting` | Built from the Web App screenshots |
| API Pentesting | `/api-pentesting` | Built from the API Pentesting screenshots |
| Network Pentesting | `/network-pentesting` | Built to match the API Pentesting layout. No page screenshot was provided. |
| About Us | `/about-us` | Built from the About Us screenshots |
| Why Choose Haxzen | `/why-choose-haxzen` | Built from the Why Choose Haxzen screenshots |
| Privacy Policy | `/privacy-policy` | Built from the Privacy Policy screenshot |
| Terms and Conditions | `/terms-and-conditions` | Built from the Terms of Service screenshot |
| Contact Us | `/contact-us` | Built from the Get in Touch screenshots |

Backend work has not started. Forms do not save data. Files are not uploaded. There is no database connection.

## Design tokens

Colors and the font are defined in `app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `page` | transparent | Sections show the body gradient |
| `heading` | `#4eb2ff` | Logo blue for icons, rules, and focus. Not used for headings |
| `gold` | `#4eb2ff` | Same blue, kept for older icon classes |
| `ink` | `#e8e6e9` | Primary text, the same off-white as the footer labels |
| `muted` | `#b7b3b8` | Body copy, the same soft white as the footer links |
| `copy-blue` | `#b7b3b8` | Same soft white, used by older body classes |
| `accent-red` | `#ff4d96` | Magenta for dots and the footer rule, not for text |
| body background | `#07080d` with a soft glow behind the hero | Product-site page, in the spirit of snyk.io |
| `.glass` | flat dark card `#101218` | Content cards, forms, and the legal column |

Buttons and number badges use solid logo blue `#0077ee` or magenta `#d4147a` so the white label stays readable.

The font is Geist, loaded in `app/layout.tsx`.

Two layout classes in `globals.css` are not Tailwind utilities:

- `.nav-desktop` is hidden below 1280px and shown from 1280px up.
- `.nav-toggle` and `.nav-mobile-panel` do the opposite. The mobile menu button is visible below 1280px.

Do not replace these with `hidden` / `xl:block` unless the breakpoint is checked on a real phone-width viewport. The desktop nav and the menu button must not both be visible.

Shared finish classes, also in `app/globals.css`:

- `.bg-night` and `.bg-ember` are transparent, so those sections show the logo gradient.
- `.glass` is the frosted dark card. `.glass-lift` adds the hover rise.
- `.field` is the dark form control. Scope forms and the contact enquiry use it so focus and radius stay the same.

The header is sticky. `scroll-padding-top` keeps in-page links from hiding under it.

## Layout components

### `Navbar`

File: `components/layout/Navbar.tsx`  
Used on: every page, through `app/layout.tsx`  
Client component. It needs `usePathname` for the active tab and `useState` for the mobile menu.

What it does:

- Renders the six links from `lib/navigation.ts`.
- Marks the link whose `href` equals the current path. Home is active only on `/`.
- Closes the mobile menu after a route change.
- Locks body scroll while the mobile menu is open.

Maintenance:

- Add or rename a tab in `lib/navigation.ts`, not in this file.
- The active style is blue text. Do not add a second active style on one page only.
- The menu button must keep a real `width` and `height` on its icon. An SVG with only a CSS size class can collapse inside the flex header.

### `Logo`

File: `components/layout/Logo.tsx`  
Used by: `Navbar`  
Asset: `public/brand/logo.jpeg`  
Tab icon: `public/brand/icon.jpeg`

These are the files supplied in `public/brand`. The header uses the full lockup. The bird is the browser icon. The mark links to `/`.

Do not swap this for a hand-drawn SVG. If a new logo file is supplied, replace the PNG and keep the `alt` text as "Haxzen".

### `Footer`

File: `components/layout/Footer.tsx`  
Used on: every page, through `app/layout.tsx`

Columns: Contact, Legal, Follow Us. All three start on the same line and are left-aligned. Column labels are small off-white capitals. Links are soft white and turn solid white on hover. The contact block has `id="contact"` and still lists the phone numbers and personal emails from the Home screenshot. "Contact Us" opens `/contact-us`.

Contact values are the emails and phone numbers from the Home screenshot. They use `mailto:` and `tel:` links.

Legal links:

- Contact Us goes to `/contact-us`.
- Privacy Policy goes to `/privacy-policy`.
- Terms and Conditions goes to `/terms-and-conditions`. The page heading is "Terms of Service".

Social icons link to `#follow`. Real profile URLs were not in the screenshots. Replace the `href` values when the URLs are provided. Do not invent profile addresses.

## UI components

### `Container`

File: `components/ui/Container.tsx`  
Props: `children`, optional `className`

Centers content at `max-w-7xl` with the same side padding as the navbar. Use it for every new section so the hero, forms, and footer line up. Pass `className` for section padding, not for a different page width.

### `ButtonLink`

File: `components/ui/ButtonLink.tsx`  
Props: `href`, `children`, `variant` (`gold` or `outline`), optional `className`

A Next.js `Link` styled as a button. `gold` is the primary action. `outline` is the white border used on the dark hero.

Use this for navigation actions. Use a real `<button type="submit">` inside forms. Do not turn the scope submit control into a link.

### `ShowMore`

File: `components/ui/ShowMore.tsx`  
Props: `text`  
Client component.

Clamps the paragraph to four lines and reveals the rest. The button label switches between "Show more" and "Show less". It does not load extra copy. The full string passed in `text` is the only content.

Used by the three Home service cards. If a later page needs a longer description, pass the longer string. Do not fetch it here.

## Home sections

Home is `app/page.tsx`. Order: Hero, ServiceOverview, HowItWorks, SecurityStandards. Navbar and footer come from the layout.

### `Hero`

File: `components/sections/Hero.tsx`  
Props:

- `title`
- `description`
- `primaryAction` with `label` and `href`
- optional `secondaryAction` with `label` and `href`

Dark rounded panel with the red ribbon drawn in `HeroArt`. The ribbon is decoration and is hidden from assistive tech.

Current Home actions:

- "Get a Free Assessment" goes to `/contact-us`.
- "Our Services" goes to `/#services`.

There is no assessment form on Home. Do not point the primary button at the Web App scope form unless that is requested. Reuse `Hero` only when a new page has the same dark panel. A different hero layout needs its own component.

### `ServiceOverview`

File: `components/sections/ServiceOverview.tsx`  
Props: none. Copy and cards are inside the file.  
Section id: `services`

Heading and intro sit above three cards. The cards stack in a zigzag: left, right, left. They enter from the same side they sit on. Each card uses one illustration from `ServiceArt`, a longer description, and three coverage points. Odd cards use logo blue. The middle card uses logo magenta.

Cards:

1. Web Application Testing
2. API Penetration Testing
3. Security Review

The opening sentences keep the original Home copy. The extra sentences and coverage points were added when the cards were expanded. When a service page exists, a card can link there, but that link is not wired yet.

### `ServiceArt`

File: `components/sections/ServiceArt.tsx`  
Exports: `WebTestingArt`, `ApiTestingArt`, `ReviewArt`

Original SVG stand-ins for the three photographs on the Home cards. They are decorative. Replace an export only if a real approved image is supplied for that card.

### `HowItWorks`

File: `components/sections/HowItWorks.tsx`  
Props: none

Four steps stacked vertically in a zigzag: Request, Consultation, Assessment, Reporting. Odd cards sit left and slide in from the left in logo blue. Even cards sit right and slide in from the right in logo magenta. Each step has the original sentence, one extra sentence, and three short points. This is not the methodology grid. Do not reuse it for "Our Methodology".

### `SecurityStandards`

File: `components/sections/SecurityStandards.tsx`  
Props: none

Three glass cards: Manual Testing, Vulnerability Validation, Remediation Guidance. Each card has a line icon, the title, and the original description.

## Web App Pentesting sections

Page: `app/web-app-pentesting/page.tsx`  
Order: WebAppRiskHero, StatementBand, WebAppScopeForm, Methodology.

### `WebAppRiskHero`

File: `components/sections/WebAppRiskHero.tsx`  
Props: none

Same banner as API and Network pentesting: a heading, then `web-testing.jpg` in a rounded frame with a caption. The shared shell is `RiskBanner`.

### `StatementBand`

File: `components/sections/StatementBand.tsx`  
Props: `children`, optional `className`

Full-width `bg-ember` band with red paragraph text. The page passes the paragraph as children. Reuse this on later service pages when the screenshot shows the same orange statement. Change the words at the call site. Do not hard-code the Web App paragraph inside the component.

### `WebAppScopeForm`

File: `components/sections/WebAppScopeForm.tsx`  
Props: none  
Client component. Section id: `scope`

This form is specific to web application scope. It is not a generic contact form.

Fields from the screenshot:

- Required: first name, last name, company, work email, phone, target URL, environment, testing type, in-scope items
- Optional: out-of-scope items, preferred testing window, scope documents, additional notes

Environment choices: Production, Staging.  
Testing types: Black Box, Grey Box, White Box.  
Phone country codes are a short list in `countryCodes`. The closed control shows a globe until a code is chosen.

Documents:

- The yellow plus opens a file picker.
- Allowed extensions: pdf, doc, docx, png, jpg, jpeg, zip.
- Other types set the message "Please upload documents, images, or archives only."
- Chosen names can be removed from the list.
- Files stay in component state. They are not uploaded.

Submit:

- Uses the browser's required, email, and URL checks.
- On success, sets `submitted` and shows a note that the answers are only in the browser.
- Nothing is written to PostgreSQL. Nothing is sent by email.

When the backend phase starts, keep this layout and move validation to Zod on the client and the server. Store the submission with Drizzle. Store files in Neon Object Storage and save only the object key and metadata in PostgreSQL. Do not build a second form component for the same screen.

### `Methodology`

File: `components/sections/Methodology.tsx`  
Props: `title`, `steps`

Each step has `number`, `title`, `description`, and `icon`. Icon names today are `discovery`, `recon`, `exploit`, and `remediation`. Even steps sit in the left column. Odd steps sit in the right column, lowered on medium screens and up.

The Web App page owns the four step strings. Reuse this component for another service only when that page's screenshot uses the same staggered orange grid. If the icons differ, add a new icon name and a matching SVG in this file. Do not reuse `HowItWorks` for this layout.

## API Pentesting sections

Page: `app/api-pentesting/page.tsx`  
Order: ApiRiskHero, ApiScopeForm, EmberCardGrid (Technical Testing Process), EmberCardGrid (protocol and defense cards).

Not reused, because the screenshots differ:

- `StatementBand` is a red paragraph. This page opens with a title and an image.
- `WebAppScopeForm` is a two-column web-app form. This form is centered and asks for API fields.
- `Methodology` is a staggered step list. This page uses dark cards.

### `RiskBanner`

File: `components/sections/RiskBanner.tsx`  
Props: `title`, `caption`, `children`

Orange title, rounded visual, and a caption on the lower left. The visual is the `children`, so each service can pass its own graphic. API Pentesting and Network Pentesting both use it.

### `ApiRiskHero`

File: `components/sections/ApiRiskHero.tsx`  
Props: none

Renders `RiskBanner` with the API title, caption, and node graphic. Replace `NetworkArt` only if an approved image is supplied.

### `ApiScopeForm`

File: `components/sections/ApiScopeForm.tsx`  
Props: none  
Client component. Section id: `api-scope`

Centered heading "Define Your API Testing Scope" and one dark form card.

Required: first name, last name, work email, company, testing objectives, API type, target endpoints, authentication method, testing environment.  
Optional: phone, number of endpoints, authentication notes, preferred start date, scope documents, additional notes.

The screenshots show closed dropdowns, not the option lists. Current choices:

- API Type: REST, GraphQL, SOAP. REST and GraphQL are on this page. SOAP is named on the Home API card.
- Authentication Method: API Key, Bearer Token, Basic Authentication, OAuth 2.0. API keys are named on this page. Replace this list if the real menu is provided.
- Testing Environment: Production, Staging. Same values as the Web App form.

Phone uses the same country-code control as the Web App form, but it is not required.

Documents accept `.json`, `.yaml`, `.yml`, and `.pdf` only, matching "OpenAPI/Swagger, Postman collections, or PDFs". Files stay in browser state. Submit does not save or send the form. The confirmation text must change when the backend is connected.

### `EmberCardGrid`

File: `components/sections/EmberCardGrid.tsx`  
Props: optional `title`, `cards` with `eyebrow`, `title`, and `body`

Two dark cards on the orange band. The API page and the Network page each render it twice:

1. Title "Technical Testing Process". Cards: RESTful Methodology, Schema Validation.
2. No title. Cards: Protocol Security, Remediation Guidance.

Pass new cards through props. Do not put page copy inside the component. Do not use this for the Home service cards or the methodology steps.

## Network Pentesting sections

Page: `app/network-pentesting/page.tsx`  
Order: NetworkRiskHero, NetworkScopeForm, EmberCardGrid (Technical Testing Process), EmberCardGrid (controls and remediation).

No screenshot was provided. The page follows the API Pentesting layout. Replace the copy if a screenshot arrives.

Reused: `RiskBanner` (through `NetworkRiskHero`), `EmberCardGrid`, navbar, footer, and container.  
Not reused: `ApiScopeForm`, because the fields are about APIs rather than networks.

### `NetworkRiskHero`

File: `components/sections/NetworkRiskHero.tsx`  
Props: none

`RiskBanner` with the title "Network Security Risks" and a simple path graphic: internet, firewall, and internal hosts.

### `NetworkScopeForm`

File: `components/sections/NetworkScopeForm.tsx`  
Props: none  
Client component. Section id: `network-scope`

Same centered form shell as the API page.

Required: first name, last name, work email, company, testing objectives, assessment type, in-scope addresses, access method, testing environment.  
Optional: phone, number of hosts, access details, preferred start date, scope documents, additional notes.

Choices, until a screenshot provides the real menus:

- Assessment Type: External Network, Internal Network, Wireless
- Access Method: VPN, On-site, Jump host
- Testing Environment: Production, Staging

Documents accept `.pdf`, `.png`, `.jpg`, and `.jpeg`. The helper text says network diagrams or PDFs. Files stay in the browser. Submit does not save or send the form.

## About Us sections

Page: `app/about-us/page.tsx`  
Order: AboutIntro. Navbar and footer come from the layout.

The screenshot is a dark page with two blocks and then the existing footer. No portraits, story, or value cards are visible, so none were added.

### `AboutIntro`

File: `components/sections/AboutIntro.tsx`  
Props: `eyebrow`, `headline`, `expertsTitle`, `people` with `name` and `role`

Current copy:

- Eyebrow: Our Core Values
- Headline: Elite Defense. Absolute Security.
- Experts: Supriyo Gayen, Principal Penetration Tester & Security Architect; Rishav Yadav, API Security Specialist & Threat Analyst

Add a person by appending to the `people` array. Add a portrait only when an image is supplied.

## Why Choose Haxzen sections

Page: `app/why-choose-haxzen/page.tsx`  
Order: WhyHero, VerifiedFindings, RemediationGrid, ConsultBand. Navbar and footer come from the layout.

The page is dark from top to bottom. `SecurityStandards` and `HowItWorks` stay on Home. This page does not reuse them.

The photographs in the screenshots are represented by original drawings in `components/sections/WhyArt.tsx`. Replace `PanelArt` or a remedy icon only when a final image file is supplied.

### `WhyHero`

File: `components/sections/WhyHero.tsx`  
Props: `eyebrow`, `title`, `description`

Current copy: eyebrow "WHY CHOOSE HAXZEN.SECURITY", headline "Expert manual testing, not automated guesswork", and the paragraph about specialists testing by hand. The circuit panel sits on the right.

### `VerifiedFindings`

File: `components/sections/VerifiedFindings.tsx`  
Props: `eyebrow`, `title`, `description`, `items` with `icon`, `title`, and `body`

Icons: `check`, `target`, `alert`.

Current cards: Manually Reproduced, Proof of Impact, Risk-Ranked Results. The eyebrow is "VERIFIED FINDINGS" and the heading is "Signal, not noise."

### `RemediationGrid`

File: `components/sections/RemediationGrid.tsx`  
Props: `title`, `description`, `items` with `icon`, `title`, and `body`

Icons: `stack`, `stream`, `evidence`, `shield`. Each icon is a small drawing from `WhyArt.tsx`.

Current cards: Prioritized by Risk, Step-by-Step Fixes, Verified Evidence, Fix Validation. Titles are gold. The heading "Actionable Remediation" is centered.

### `ConsultBand`

File: `components/sections/ConsultBand.tsx`  
Props: `title`, `description`, `actionLabel`, `actionHref`  
Uses `ButtonLink`.

"Request a Consultation" opens `/contact-us`, the same page as "Get a Free Assessment" and the footer "Contact Us" link.

## Shared helpers

### `lib/navigation.ts`

Single list of main tabs: label and href. `Navbar` reads this list. Future pages must use these exact paths:

- `/`
- `/web-app-pentesting`
- `/api-pentesting`
- `/network-pentesting`
- `/about-us`
- `/why-choose-haxzen`

### `lib/utils.ts`

`cn()` joins class names and drops empty values. Use it when a component has variants. Do not add a class-name library.

## Rules for new pages

1. Build only from the screenshots for that page. Do not copy Home or Web App sections onto a page that does not show them.
2. Before adding a component, check this document. Reuse the component when the structure matches. Pass the new copy through props.
3. Create a new component when the layout or behavior is actually different.
4. Put page copy in the page file when the section component is reusable. Keep one-off copy inside the section when the component is used by only one page.
5. Add the page under `app/<route>/page.tsx` and set `metadata.title`. The root layout adds " | Haxzen".
6. Do not add a second navbar or footer inside the page.
7. After the page exists, add a row to the status table above and a section to this document.

## Privacy Policy

Page: `app/privacy-policy/page.tsx`  
Uses `LegalDocument`.

The screenshot is a black page with the heading "Privacy Policy" and five paragraphs, then the existing footer. The contact address in the last paragraph is `security@haxzen.security`.

### `LegalDocument`

File: `components/sections/LegalDocument.tsx`  
Props: `title`, `children`

A narrow column on a black page. Privacy Policy passes paragraphs. Terms passes an introduction and numbered clauses. The clause title sits directly above its paragraph.

## Terms and Conditions

Page: `app/terms-and-conditions/page.tsx`  
Uses `LegalDocument`.

The footer label stays "Terms and Conditions". The page heading from the screenshot is "Terms of Service".

Sections: an introduction, then Scope of Services, Client Responsibilities, Reporting and Confidentiality, Limitation of Liability, and Governing Law.

## Contact Us

Page: `app/contact-us/page.tsx`  
Uses `ContactEnquiry`.

The page heading is "Get in Touch". The left column shows `security@haxzen.com` and the headquarters address from the screenshot. The right column is the enquiry form.

Required: first name, last name, business email, company name, service, and the authorization checkbox. Optional: application URL and additional information.

The service menu was closed in the screenshot. The current options are Web Application Pentesting, API Pentesting, Network Pentesting, and Security Review. Replace that list when the real options are provided.

Submit does not send the enquiry. The confirmation says it is held in this browser only. Change that sentence when the form is connected.

"Get a Free Assessment", "Request a Consultation", and the footer "Contact Us" link all open this page.

## Planned backend

Do this only after the six page designs are approved.

| Piece | Planned location | Notes |
| --- | --- | --- |
| Database client | `lib/db` | Neon PostgreSQL through Drizzle. Credentials stay in environment variables. |
| Schema and migrations | Drizzle schema plus Drizzle Kit | Scope submissions, document metadata, and object keys. |
| Scope submission API | `app/api/scope/route.ts` or a server action | Validate with Zod on the server as well as the client. |
| File storage | Neon Object Storage, S3-compatible | Private bucket. Web App accepts PDF, DOC, DOCX, PNG, JPG, JPEG, ZIP. API accepts JSON, YAML, YML, and PDF. Network accepts PDF, PNG, JPG, and JPEG. Store the object key in PostgreSQL. Downloads use short-lived links. |
| Form library | React Hook Form and Zod | Add them when the Web App form is connected. Do not rewrite the visible fields. |
| Rate limit and duplicate guard | Server route | Required before the form can send real data. |

The confirmation text in `WebAppScopeForm`, `ApiScopeForm`, `NetworkScopeForm`, and `ContactEnquiry` must change when saving actually works. It currently says the answers stay in the browser.

## Component map

```
app/layout.tsx
  Navbar
    Logo
    links from lib/navigation.ts
  {page}
  Footer

app/page.tsx
  Hero
    ButtonLink
  ServiceOverview
    ServiceArt
    ShowMore
  HowItWorks
  SecurityStandards

app/web-app-pentesting/page.tsx
  WebAppRiskHero
  StatementBand
  WebAppScopeForm
  Methodology

app/api-pentesting/page.tsx
  ApiRiskHero
    RiskBanner
  ApiScopeForm
  EmberCardGrid
  EmberCardGrid

app/network-pentesting/page.tsx
  NetworkRiskHero
    RiskBanner
  NetworkScopeForm
  EmberCardGrid
  EmberCardGrid

app/about-us/page.tsx
  AboutIntro

app/why-choose-haxzen/page.tsx
  WhyHero
    PanelArt
  VerifiedFindings
  RemediationGrid
    StackArt, StreamArt, EvidenceArt, ShieldArt
  ConsultBand
    ButtonLink

app/privacy-policy/page.tsx
  LegalDocument

app/terms-and-conditions/page.tsx
  LegalDocument

app/contact-us/page.tsx
  ContactEnquiry
```

`Container` is used inside the navbar, footer, and the section components above.
