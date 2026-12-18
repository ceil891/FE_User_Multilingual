# User Web HaoHSK-Inspired Design Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the learner-facing web experience in `DuAnThucTap_FE` around the clear, content-rich page structure shown in the HaoHSK screenshot, with interface locales EN, ZH, JA, KO, and VI and learning languages EN, ZH, JA, and KO.

**Architecture:** Keep the existing two standalone frontend folders. Build the learner UI in `DuAnThucTap_FE` only; keep administration screens in `DuAnThucTap_FE_Admin`. Refactor the current user app shell into reusable header, content navigation, app-download banner, language-aware content pages, and responsive sections; preserve separate interface-locale and learning-language state.

**Tech Stack:** Existing React 19, TypeScript, React Router 7, Vite 8, i18next/react-i18next, and lucide-react in the `DuAnThucTap_FE` standalone frontend folder. Use existing package dependencies; add no design framework for this plan.

**Spec:** `../DuAnThucTap/docs/PROJECT_SPEC.md` (product scope); current frontend entry points and package instructions in `README.md` and `src/`.

## Global Constraints

- The user interface supports English (EN), Chinese (ZH), Japanese (JA), Korean (KO), and Vietnamese (VI).
- Learning courses support English (EN), Chinese (ZH), Japanese (JA), and Korean (KO); Vietnamese is an interface locale, not a learning-language option.
- Interface locale and learning language are independent preferences.
- One learner account can select multiple learning languages and enroll in multiple courses.
- The MVP levels are Beginner, Intermediate, and Advanced.
- Student-facing course material is published content; do not show draft or pending teacher content.
- Frontend pages use actual backend API contracts when connected; preview content must be identified as sample content and must not imply a successful API action.
- Keep the admin application and admin navigation in `DuAnThucTap_FE_Admin`; this plan changes only `DuAnThucTap_FE`.
- The attached HaoHSK screenshot is visual reference for hierarchy, density, and navigation. Its brand, HSK-specific taxonomy, metrics, app-download QR code, and Chinese-only copy are not product requirements.
- Do not add exam-standard selectors (HSK/JLPT/TOPIK/CEFR) to MVP navigation; use the approved learning-language and proficiency-level choices until exam scope is specified.

## Review Focus

- **Locale and learning language differ:** changing the top-level locale must preserve the selected learning language and current page; cover in locale selector and persisted preference checks.
- **Long translations and non-Latin scripts:** header, menus, cards, stats, and hero must wrap without clipping across EN/ZH/JA/KO/VI; cover in the locale showcase and narrow layout review.
- **No learning language selected:** show a clear choose-language prompt and neutral course state, not a silently selected Chinese course; cover on home and course discovery.
- **Unavailable backend data:** loading, empty, and error states must not look like real counts or successful course enrollments; cover on content cards and page summaries.
- **Small screens and keyboard use:** primary navigation remains reachable and page actions remain visible at mobile width and with keyboard focus; cover in responsive and accessibility review.

---

## Visual direction from the reference

Translate the screenshot's page hierarchy into the language-learning product:

1. A compact white top bar with brand at the left, grouped learning navigation in the center, and learning-language, interface-locale, profile, and primary action controls at the right.
2. A shallow info strip directly below the navigation for a contextual tip, such as how to use the current learning tool. Hide it when there is no useful message.
3. A wide, dark app-download banner with product description and store link. Make it dismissible and responsive; show the QR code only when a real app-download URL and QR asset are provided.
4. Breadcrumb above the current content page.
5. A large, high-contrast topic hero with a small category badge, clear heading, short description, and up to three verified content facts. For the MVP, facts come from API data; use skeletons or omit the fact row until data loads.
6. A content body with clear section navigation/filter controls and repeated topic or course cards. Keep long resource directories in lower page sections or dedicated course pages.

Use the screenshot's lively, editorial hierarchy and rounded controls without copying HaoHSK's logo, exact red banner, HSK labels, numeric claims, QR code, or other assets. The learner portal remains one multilingual product; content language is shown on content cards and does not determine interface locale.

## Information architecture for the learner app

- **Home:** select a learning language, resume a course when available, browse learning categories, and surface curated beginner paths.
- **Courses:** filter by learning language and approved level; open a course detail page.
- **Course detail:** breadcrumb, language/level badge, topic hero, verified lesson counts, course overview, published lesson list, and enroll/continue action based on real session/API state.
- **Practice:** entry points for vocabulary, grammar, flashcards, and quizzes. Do not show AI tutor or automatic review features in MVP.
- **Shared navigation:** courses, practice, vocabulary/grammar, dictionary, blog/guides when available; no Admin or Teacher links in this app.

## File map

All paths below are relative to `DuAnThucTap_FE/`.

- Modify: `src/main.tsx` — replace monolithic page and navigation markup with app router composition.
- Create: `src/app/AppShell.tsx` — sticky responsive header, main navigation, context strip, footer, and app banner placement.
- Create: `src/app/routes.tsx` — learner-only route tree for home, courses, course detail, and design preview.
- Create: `src/components/AppDownloadBanner.tsx` — dismissible app promo with optional store URL/QR asset; omit QR if not configured.
- Create: `src/components/ContentHero.tsx` — reusable category/course hero receiving localized title, description, category, and optional verified facts.
- Create: `src/components/Breadcrumbs.tsx` — accessible breadcrumb navigation.
- Create: `src/components/LanguageSelectors.tsx` — separate learning-language and interface-locale controls, preserving their independent storage keys.
- Create: `src/features/home/HomePage.tsx` — learner home page and language selection.
- Create: `src/features/catalog/CoursesPage.tsx` and `CourseDetailPage.tsx` — discovery, filters, course detail, and empty/loading/error states.
- Create: `src/features/practice/PracticePage.tsx` — MVP practice entry cards.
- Create: `src/i18n/` — translations for interface locales `en`, `zh`, `ja`, `ko`, `vi`, separate from learning-language codes `en`, `zh`, `ja`, `ko`.
- Create: `src/styles/tokens.css` and feature styles — tokenized color/spacing/type and responsive component styles.
- Modify: `README.md` — user app routes, design reference interpretation, and preview/API status.

---

### Task 1: Refactor the user app shell and design foundation

**Files:**
- Modify: `src/main.tsx`
- Create: `src/app/AppShell.tsx`
- Create: `src/app/routes.tsx`
- Create: `src/styles/tokens.css`
- Modify: `src/styles.css`

**Interfaces:**
- `AppShell` owns learner-facing navigation and shared page frame.
- `routes.tsx` exports the router used by `main.tsx`; only public/learner paths belong here.
- Preserve the existing Vite entry and `npm run build` command.

- [ ] Define user-app tokens for page background, surface, primary/secondary actions, text, border, spacing, radii, and responsive breakpoints; retain a warm, readable learning tone.
- [ ] Build a compact header with brand, grouped learning navigation, separate learning-language and locale selectors, and profile/sign-in affordance.
- [ ] Add desktop dropdown navigation and mobile menu behavior without fixed-width translated labels.
- [ ] Remove Teacher/Admin destinations and role switching from the user shell; Admin screens remain in `DuAnThucTap_FE_Admin`.
- [ ] Keep a `/design` preview route for checking buttons, fields, badges, and empty/loading/error states in all five interface locales.
- [ ] Build the user frontend and confirm the refactor compiles before adding page sections.

### Task 2: Create the HaoHSK-inspired page primitives

**Files:**
- Create: `src/components/AppDownloadBanner.tsx`
- Create: `src/components/ContentHero.tsx`
- Create: `src/components/Breadcrumbs.tsx`
- Create: component styles under `src/styles/`
- Modify: `src/i18n/`

**Interfaces:**
- `ContentHero` accepts category label, heading, description, and optional facts; facts are absent while unverified/unavailable.
- `AppDownloadBanner` accepts optional app-store URL and QR image; when these are missing, do not render a fake link or placeholder QR.
- `Breadcrumbs` accepts ordered `{ label, href? }` items and marks the final item as the current page.

- [ ] Implement sticky header spacing, information strip, app banner, breadcrumb, hero, and content section styling to match the screenshot's hierarchy.
- [ ] Implement banner dismiss state for the current session and an accessible close button.
- [ ] Use generic product copy and content metadata; do not copy HaoHSK-specific HSK counts, phrases, logos, app marks, or QR image.
- [ ] Add a page preview showing the primitives with long EN/JA/KO labels and ZH text.
- [ ] Confirm banner and hero stack cleanly at mobile widths and omit optional facts/QR when not provided.

### Task 3: Redesign the multilingual learner home and course discovery

**Files:**
- Create: `src/features/home/HomePage.tsx`
- Create: `src/features/catalog/CoursesPage.tsx`
- Create: `src/features/catalog/CourseDetailPage.tsx`
- Modify: `src/app/routes.tsx`
- Modify: `src/i18n/`

**Interfaces:**
- Course filters use `learningLanguage: 'en' | 'zh' | 'ja' | 'ko'` and `level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'`; interface locale is not used as a course filter.
- Course summary facts are rendered only when returned by an actual API; mock data must be labeled preview-only.

- [ ] Design home around a choose/resume learning action, supported language tiles, and grouped course/practice entry cards.
- [ ] Build course discovery controls for all four learning languages and three approved levels; an empty language choice prompts the learner to choose one.
- [ ] Build course detail with breadcrumb, language/level badge, reusable hero, course summary, and published lesson list.
- [ ] Add loading, no-results, empty-course, API-error, and unauthenticated enrollment states without fake successful enrollment.
- [ ] Add complete strings for every new visible label in EN/ZH/JA/KO/VI and keep course content language visibly separate from UI language.

### Task 4: Add MVP practice entry points and responsive/accessibility review

**Files:**
- Create: `src/features/practice/PracticePage.tsx`
- Modify: `src/app/routes.tsx`
- Modify: `src/styles/`
- Modify: `README.md`

- [ ] Add entry cards for vocabulary, grammar, flashcards, and quizzes; route only to implemented or clearly marked unavailable destinations.
- [ ] Verify interface-locale changes among EN/ZH/JA/KO/VI preserve the learning-language choice and active page.
- [ ] Review home, catalog, course detail, and practice at 1440px, 768px, and 390px widths for wrapping, overflow, banner dismissal, and menu access.
- [ ] Review keyboard focus, semantic headings, select labels, breadcrumb semantics, menu state, and dismiss-button accessible names.
- [ ] Run `npm run build` and record any backend endpoints still missing for the next implementation phase.

## Handoff

This plan changes only the user-facing app under `DuAnThucTap_FE`. The Admin app remains separately maintained under `DuAnThucTap_FE_Admin`. The visual target is a multilingual learning website with a reference-inspired header, contextual strip, optional app promotion, breadcrumbs, strong topic hero, and structured learning content; all counts, enrollment states, and course content must come from a real API or be explicitly identified as preview data.
