# Smart CampusMap - Design Guidelines

## Design Approach

**Selected Framework:** Material Design with Google Maps-inspired navigation patterns
**Justification:** This utility-focused campus navigation platform requires clarity, efficiency, and familiar interaction patterns. Material Design provides the systematic foundation while Google Maps patterns ensure intuitive wayfinding.

**Core Principles:**
- Navigation-first: Map interface is the primary interaction surface
- Instant clarity: Students must find locations within 30 seconds
- Mobile-optimized: Touch-friendly targets, thumb-reachable controls
- Data density: Balance information richness with visual simplicity

## Color Palette

**Light Mode:**
- Primary: 142 71% 45% (Campus Green - vibrant, trustworthy)
- Primary Variant: 142 71% 35% (Deeper green for emphasis)
- Secondary: 210 100% 56% (Navigation Blue - action-oriented)
- Surface: 0 0% 98% (Off-white backgrounds)
- Error: 0 84% 60% (Clear warnings)
- Text Primary: 220 13% 18%
- Text Secondary: 220 9% 46%

**Dark Mode:**
- Primary: 142 65% 55% (Softened green for OLED)
- Surface: 220 13% 10% (Deep backgrounds)
- Surface Elevated: 220 13% 15% (Cards, overlays)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 70%

**Map-Specific Colors:**
- Available Room: 142 71% 45% (Green indicator)
- Occupied Room: 0 84% 60% (Red indicator)
- Unknown Status: 45 5% 55% (Neutral gray)
- Business Pin: 280 67% 55% (Purple distinction)
- Your Location: 210 100% 56% (Blue pulse)

## Typography

**Font Families:**
- Primary: 'Inter' (body text, UI elements) - Google Fonts CDN
- Display: 'Poppins' (headings, CTAs) - Google Fonts CDN
- Monospace: 'JetBrains Mono' (coordinates, room numbers) - Google Fonts CDN

**Scale:**
- Hero/Display: text-4xl to text-6xl font-bold (Poppins)
- Section Headers: text-2xl to text-3xl font-semibold (Poppins)
- Card Titles: text-lg font-semibold (Inter)
- Body Text: text-base font-normal (Inter)
- Captions/Meta: text-sm font-medium (Inter)
- Micro Text: text-xs (Inter)
- Room Numbers: text-sm font-mono (JetBrains Mono)

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Tight spacing: p-2, gap-2 (dense lists)
- Standard spacing: p-4, gap-4 (cards, buttons)
- Section spacing: py-8, py-12, py-16 (page sections)
- Hero spacing: py-20 (landing hero)

**Grid System:**
- Mobile: Single column, full-width map
- Tablet (md:): 2-column sidebars with map
- Desktop (lg:): 3-column layout (sidebar-map-panel)

**Container Constraints:**
- Map container: w-full h-full (viewport-filling)
- Sidebar panels: max-w-sm to max-w-md
- Content cards: max-w-2xl
- Modal dialogs: max-w-lg
- Admin dashboard: max-w-7xl

## Component Library

### Navigation Components
**Bottom Navigation Bar (Mobile):**
- 5 tabs: Map, Rooms, Businesses, Events, Profile
- Icons from Heroicons (outline style)
- Active state: filled icon + primary color
- Height: h-16 with safe-area-inset-bottom

**Top Search Bar:**
- Floating overlay on map with backdrop-blur
- Rounded-full with shadow-lg
- Search icon (Heroicons: magnifying-glass)
- Voice search icon (Heroicons: microphone)

**Map Controls:**
- Floating action buttons (FABs) - rounded-full
- Location centering: bottom-right corner
- Zoom controls: right side, stacked vertically
- Layer switcher: top-right corner

### Data Display Components

**Room Cards:**
- Compact list items with 3-line layout
- Room number (text-lg font-mono)
- Status badge (rounded-full, colored dot + text)
- Ratings row: stars + metrics (quiet/group/light icons)
- Navigation arrow (Heroicons: arrow-right)

**Business Listing Cards:**
- Horizontal card layout (image-left, content-right on mobile)
- Business logo (rounded-lg, w-16 h-16)
- Name, category tag, operating hours
- Quick actions: Chat, Navigate, Follow buttons
- Distance indicator with location icon

**Map Pins:**
- Custom SVG markers (not generated, use icon fonts)
- Building pins: rounded square with letter initial
- Business pins: circular with logo
- Room pins: dot with status color ring
- Cluster pins: numbered circles with count

### Forms & Inputs

**Search Input:**
- Rounded-full with pl-10 for icon
- Clear button (×) appears on input
- Autocomplete dropdown: shadow-xl, rounded-xl
- Recent searches section in dropdown

**Room Rating Form:**
- Star rating component (5 stars, half-star precision)
- Slider inputs for noise/lighting/air (range 1-10)
- Tag selection (chips): "Quiet", "Group Study", "Good WiFi"
- Submit button: w-full, rounded-lg

**Business Registration Form:**
- Multi-step wizard (3 steps: Info, Location, Preview)
- Progress indicator at top (3 dots, filled = completed)
- File upload for logo (drag-drop zone, dashed border)
- Map picker for location (embedded mini-map)

### Interactive Elements

**Buttons:**
- Primary: bg-primary text-white rounded-lg px-6 py-3
- Secondary: border-2 border-primary text-primary
- FAB: rounded-full w-14 h-14 shadow-lg
- Icon-only: p-2 rounded-full hover:bg-surface-elevated
- On-image buttons: backdrop-blur-md bg-white/20 (no hover states needed)

**Navigation Directions Panel:**
- Slide-up bottom sheet (mobile)
- Turn-by-turn steps with icons
- Estimated time and distance header
- "Start Navigation" prominent button
- Alternative routes accordion

**Status Indicators:**
- Available: Green dot + "Free" text
- Occupied: Red dot + "In Use" text
- Unknown: Gray dot + "Unknown" text
- Loading: Animated pulse skeleton

### Overlays & Modals

**Business Detail Modal:**
- Full-screen on mobile, centered card on desktop
- Close button (top-right, Heroicons: x-mark)
- Scrollable content area
- Fixed footer with action buttons
- Image gallery carousel at top

**Admin Dashboard:**
- Sidebar navigation (collapsed on mobile)
- Data tables with sort/filter
- Approval queue cards (pending/approved/rejected tabs)
- Analytics charts (simple bar/line charts)
- Bulk action toolbar (appears on selection)

## Animations

**Use Sparingly:**
- Map transitions: smooth pan/zoom (300ms ease-out)
- Modal entry: slide-up from bottom (250ms ease-out)
- Tab switching: fade + slide (200ms)
- Loading states: subtle pulse animation
- NO complex scroll animations
- NO parallax effects
- NO decorative animations

## Images

**Hero Section (Landing Page):**
- Large hero image: Campus aerial view or students using app on campus
- Dimensions: 1920×1080px recommended
- Overlay: gradient from transparent to semi-black for text readability
- Position: Cover background, centered

**Business Listings:**
- Business logos: 200×200px square
- Product images: 400×400px, rounded corners
- Event banners: 1200×600px landscape

**Room/Building Images:**
- Interior photos: 800×600px
- Building exteriors: 1200×800px
- Study space previews: 600×400px

**Onboarding/Tutorial:**
- Feature illustrations: 400×400px, minimal style
- Map screenshots: 800×1200px (mobile viewport)

**Placeholder Strategy:**
- Use subtle gradient backgrounds for missing images
- Icon placeholders for businesses without logos
- Skeleton loaders for loading states

## Accessibility

- Maintain WCAG AA contrast ratios (4.5:1 for text)
- All interactive elements: min 44×44px touch targets
- Form inputs: clear labels, error states with icons + text
- Map pins: sufficient size (min 32×32px) with clear icons
- Dark mode: consistent implementation across all inputs/forms
- Skip-to-map link for keyboard navigation
- Screen reader labels for all icon-only buttons
- Color-blind friendly status indicators (icon + color + text)