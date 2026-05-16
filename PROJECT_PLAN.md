# Reducate.ai Frontend Assignment Plan

## Goal

Build an original, responsive university landing page inspired by `jguni.in` using Next.js and Tailwind CSS. The finished project should look polished enough for an internship submission, remain easy to explain in a short demo video, and keep the codebase clean enough to signal solid frontend habits.

## Product Direction

- Position the page as a premium, future-focused university experience rather than a direct clone of the reference site.
- Keep the content dense enough to feel complete, but avoid reproducing the reference site's long-form information dump.
- Prioritize a strong first viewport, clean hierarchy, responsive behavior, and restrained motion.

## Visual Direction

- **Tone:** premium, academic, modern
- **Palette:** deep navy, warm off-white, emerald accent, muted gold
- **Typography:** strong serif/display face for headlines, clean sans-serif for body copy
- **Imagery:** student and campus-focused visuals that make the institution feel real
- **Motion:** subtle scroll reveals, hover states, sticky navigation, and smooth anchor transitions

## Page Architecture

1. **Navbar**
   - Logo
   - Anchor links
   - Desktop CTA
   - Mobile menu

2. **Hero**
   - Main headline
   - Supporting copy
   - Primary and secondary CTA
   - Campus/student image
   - Quick stats

3. **About**
   - Short institutional introduction
   - Three value statements

4. **Programs**
   - Undergraduate
   - Postgraduate
   - Doctoral
   - Certificate courses
   - Each card shows representative programs only

5. **Why Choose Us**
   - Interdisciplinary approach
   - Experiential learning
   - Future-ready pedagogy
   - Faculty from academia and industry

6. **Campus Experience**
   - Image-led section
   - Short copy
   - Supporting highlights

7. **Testimonials**
   - Three concise student quotes

8. **CTA**
   - Final conversion block
   - Apply / brochure actions

9. **Footer**
   - Navigation
   - Contact details
   - Social links

## Component Structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  navbar.tsx
  hero.tsx
  about.tsx
  programs.tsx
  features.tsx
  campus.tsx
  testimonials.tsx
  cta.tsx
  footer.tsx
data/
  site.ts
public/
  images/
```

## Implementation Order

1. Scaffold the Next.js and Tailwind project.
2. Add shared theme tokens, typography, layout utilities, and section spacing.
3. Build all sections as static responsive components.
4. Add local image assets and refine hierarchy.
5. Add mobile navigation and focused interactions.
6. Perform accessibility and responsiveness cleanup.
7. Run browser QA on desktop and mobile viewports.
8. Deploy, record walkthrough, and prepare the final submission email package.

## Responsive Strategy

- Design mobile-first where possible, but lock the hero and navigation early because they carry the most layout risk.
- Use single-column stacking below tablet breakpoints.
- Keep CTA buttons reachable and text readable at narrow widths.
- Avoid horizontal overflow from decorative elements, wide cards, or long course names.

## Engineering Standards

- Use semantic HTML landmarks.
- Keep data separate from layout where it improves readability.
- Reuse button, badge, and section patterns instead of duplicating markup.
- Keep animation decorative, not functional.
- Prefer static generation-friendly code and lightweight dependencies.

## Submission Deliverables

- GitHub repository link
- Hosted deployment link
- Demo video between 2 and 5 minutes
- Full name
- Phone number

## Demo Video Checklist

1. Open with the desktop hero and navbar.
2. Scroll through every section.
3. Show hover states and any motion.
4. Switch to mobile width and demonstrate navigation plus responsive stacking.
5. End with the deployed URL and repository overview.

## Biggest Risk

The easiest way to weaken this submission is to overbuild: too many sections, too much text, and too many effects. The project should feel deliberate, not crowded. Strong hierarchy and responsive polish matter more than feature count.
