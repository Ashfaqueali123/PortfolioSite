# Portfolio Website Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from modern portfolio platforms (Behance, Dribbble, Awwwards) combined with clean blog aesthetics (Medium, Ghost) and contemporary UI patterns (Linear, Stripe).

**Key Principles:**
- Visual storytelling through bold imagery and typography
- Asymmetric layouts for creative distinction
- Strategic whitespace for professional polish
- Smooth micro-interactions without distraction

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: 220 15% 8% (deep slate)
- Surface: 220 12% 12% (elevated panels)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%
- Accent: 260 80% 65% (vibrant purple)
- Border: 220 10% 18%

**Light Mode:**
- Background: 0 0% 100%
- Surface: 0 0% 98%
- Text Primary: 220 15% 12%
- Text Secondary: 220 10% 45%
- Accent: 260 70% 55%
- Border: 220 10% 88%

### B. Typography
- **Display/Headings:** Inter (weights: 700, 600)
- **Body/UI:** Inter (weights: 400, 500)
- **Code/Technical:** JetBrains Mono (weight: 400)

**Scale:**
- Hero Display: text-6xl md:text-7xl lg:text-8xl
- Section Headers: text-4xl md:text-5xl
- Card Titles: text-xl md:text-2xl
- Body: text-base leading-relaxed

### C. Layout System
**Spacing Units:** Tailwind 4, 6, 8, 12, 16, 24, 32
- Consistent section padding: py-16 md:py-24 lg:py-32
- Card spacing: p-6 md:p-8
- Tight groupings: gap-4
- Generous separation: gap-12 or gap-16

**Grid System:**
- Portfolio: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Blog: grid-cols-1 md:grid-cols-2 with max-w-6xl
- Container: max-w-7xl mx-auto px-6

---

## Component Library

### Navigation
Sticky header with blur backdrop (backdrop-blur-xl bg-opacity-80), logo left, nav links center/right, mobile hamburger menu with slide-in drawer.

### Hero Section
**Large Hero Image** - Full-width asymmetric hero:
- Left 60%: Large professional headshot or workspace image with gradient overlay
- Right 40%: Bold display text, tagline, dual CTAs (primary + outline on blurred background)
- Height: min-h-screen with centered content

### Portfolio Gallery
Masonry-style or staggered grid layout:
- Project cards with hover scale effect (scale-105)
- Image with overlay showing title/category on hover
- Click opens modal with full project details, multiple images, description, tech stack
- Filter pills for categories (All, Web, Design, Apps)

### Blog Section
Magazine-style layout:
- Featured post: Large card spanning 2 columns with big image
- Regular posts: Grid cards with thumbnail, title, excerpt, date, read time
- Category tags and author info
- Individual post page: max-w-prose with full-bleed images

### Contact Form
Two-column layout (lg screens):
- Left: Form (Name, Email, Message textarea) with floating labels
- Right: Contact info card (email, social links, availability status)
- Mobile: Stacked single column
- Submit with loading state and success message

### Footer
Three-column grid:
- Column 1: Logo + tagline
- Column 2: Quick links (Portfolio, Blog, Contact)
- Column 3: Social media icons
- Bottom: Copyright + "Built with ❤️"

---

## Animations
**Minimal, purposeful only:**
- Fade-in on scroll for sections (intersection observer)
- Hover scale on cards: transition-transform duration-300
- Smooth scroll for navigation links
- Form validation shake on error

---

## Images

**Hero Section:**
- Large professional portrait or creative workspace shot (1920x1080)
- Gradient overlay: from-purple-900/40 to-transparent for text contrast

**Portfolio Projects:**
- 6-9 project thumbnails (1200x800 landscape)
- Show diverse work: websites, apps, designs

**Blog Posts:**
- Featured image per post (1200x600)
- Can use abstract tech/design imagery if no specific photos

**About Section:**
- Casual professional photo (800x800 square)

All images: WebP format, lazy-loaded, with subtle zoom on hover