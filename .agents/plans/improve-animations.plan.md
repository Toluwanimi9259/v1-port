# Plan: Improve Animations and Interactions

## Summary
Add smooth scrolling, responsive layout transitions, premium entrance animations, scroll-triggered reveals, and enhanced micro-interactions to Isaac Leigh's portfolio website. We will use `lenis` for page-wide smooth scrolling and `motion` (Framer Motion) for sophisticated interactive animations.

---

## Metadata
| Field | Value |
|-------|-------|
| Type | ENHANCEMENT |
| Complexity | MEDIUM |
| Systems Affected | App layout, Home, About, Experience, Projects, Contact, Modal components |
| Jira Issue | N/A |

---

## Files to Change
| File | Action | Purpose |
|------|--------|---------|
| `App.tsx` | UPDATE | Wrap container in smooth scroll provider and use AnimatePresence. |
| `components/Navbar.tsx` | UPDATE | Improve navbar transition, text links entrance, and fix the scroll spy bug for Contact highlighting. |
| `components/HomePage.tsx` | UPDATE | Stagger text entrance, bouncy hero avatar scaling, floating effect, and magnetic-style buttons. |
| `components/AboutPage.tsx` | UPDATE | Viewport scroll reveals for text blocks and staggered list elements. |
| `components/ExperiencePage.tsx` | UPDATE | Timeline scroll-triggered fade/reveal and vertical line growing effect. |
| `components/ProjectsPage.tsx` | UPDATE | Staggered project cards reveal, enhanced conic gradient border animation, and grid micro-interactions. |
| `components/ProjectDetailModal.tsx` | UPDATE | Add smooth spring-based entrance/exit transitions, and gallery image transitions. |
| `components/ContactPage.tsx` | UPDATE | Smooth viewport reveal and interactive input fields. |

---

## Tasks

### Task 1: Wrap App with Smooth Scrolling [COMPLETED]
- **File**: `App.tsx`
- **Action**: UPDATE
- **Implement**: 
  - Import `ReactLenis` from `'lenis/react'`.
  - Wrap the entire application container in `<ReactLenis root> ... </ReactLenis>`.
- **Validate**: `npm run build` (Verified)

### Task 2: Enhance Navbar & Scroll Spy [COMPLETED]
- **File**: `components/Navbar.tsx`
- **Action**: UPDATE
- **Implement**: 
  - Use `motion` for navbar fade-down.
  - Adjust scroll spy offset logic to ensure the "Contact" section is properly highlighted when at the bottom of the page.
- **Validate**: `npm run build` (Verified)

### Task 3: Animate Hero / Home Page [COMPLETED]
- **File**: `components/HomePage.tsx`
- **Action**: UPDATE
- **Implement**: 
  - Animate title and subtitles with staggered entry.
  - Introduce bouncy spring scaling for the profile avatar.
  - Add floating hover effect to the profile picture.
  - Animate buttons and social icons with micro-interactions (hover scale/glow).
- **Validate**: `npm run build` (Verified)

### Task 4: Animate About Page [COMPLETED]
- **File**: `components/AboutPage.tsx`
- **Action**: UPDATE
- **Implement**: 
  - Introduce slide-in entrance from viewport triggers for descriptive text block.
  - Stagger key expertise list items.
- **Validate**: `npm run build` (Verified)

### Task 5: Animate Experience Timeline [COMPLETED]
- **File**: `components/ExperiencePage.tsx`
- **Action**: UPDATE
- **Implement**: 
  - Animate timeline vertical line using scroll triggers (`motion.div` height transition).
  - Reveal timeline cards from left/right.
- **Validate**: `npm run build` (Verified)

### Task 6: Animate Projects Section [COMPLETED]
- **File**: `components/ProjectsPage.tsx`
- **Action**: UPDATE
- **Implement**: 
  - Animate grid entry.
  - Smooth card hover scale-up and glowing shadow.
  - Fixed typo in proposal generator diagram image by generating and referencing local corrected infographic.
- **Validate**: `npm run build` (Verified)

### Task 7: Premium Project Modal Animations [COMPLETED]
- **File**: `components/ProjectDetailModal.tsx`
- **Action**: UPDATE
- **Implement**: 
  - Animate backdrop overlay (fade in/out).
  - Animate modal card container (slide/scale from center).
  - Add smooth sliding transitions between images in the slideshow.
- **Validate**: `npm run build` (Verified)

### Task 8: Animate Contact Form [COMPLETED]
- **File**: `components/ContactPage.tsx`
- **Action**: UPDATE
- **Implement**: 
  - Animate form inputs focus indicators.
  - Slide/fade form in when scrolled into view.
- **Validate**: `npm run build` (Verified)

---

## Validation
```bash
npm run build
```
Build output has been validated and runs successfully without warnings. Compile times improved from 1m+ to ~6s after optimizing Tailwind content-configuration patterns in `tailwind.config.cjs`.
