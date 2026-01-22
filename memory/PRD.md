# Ubiratan Studio - Portfolio Website PRD

## Original Problem Statement
Build a single-page portfolio website for "Ubiratan Studio" (tattoo studio) with two distinct modes:
1. **Ubiratan Tattoo Studio (Dark Mode)**: Showcase the studio's work with a premium, artistic aesthetic
2. **Ubiratan School (White Mode)**: Educational section showcasing the tattoo school with professional, clean design

## User Personas
- **Tattoo Enthusiasts**: People looking for high-quality tattoo work in São Paulo
- **Tattoo School Prospects**: People interested in learning the art of tattooing
- **General Visitors**: People researching tattoo studios

## Core Requirements

### ✅ COMPLETED

#### Portfolio Mode (Dark Theme)
1. **Hero Section** - Two-column layout: static image of Ubiratan (left) + auto-rotating tattoo carousel (right)
2. **Main Tattoo Gallery** - "Nossos Trabalhos" with initial 6 tattoos + "Ver Mais" button for additional work
3. **Gallery Modals** - Instagram video/post embeds for each tattoo
4. **"Other Styles" Carousel** - Horizontal carousel for different tattoo styles
5. **About Section** - Studio history, achievements, and philosophy
6. **360° Virtual Tour** - Embedded Google Street View tour
7. **Location Section** - Interactive map with address
8. **Contact Information** - Phone, WhatsApp, Email, Instagram, Facebook links
9. **Floating WhatsApp Button** - "Agendar Consulta" button (green)
10. **Dark Theme** - Full black background aesthetic

#### School Mode (White Theme)
1. **School Header** - "Ubiratan School" branding with "Voltar ao Ubiratan Tattoo Studio" button
2. **School Hero Section** - Two-column layout: texts/CTAs (left) + student work carousel (right)
3. **Student Results Section** - "Resultados dos Alunos" showcase
4. **School About Section** - "Sobre a Ubiratan School" institutional content
5. **School Location Section** - Dedicated address and map
6. **School Footer** - Exclusive footer for school mode
7. **Floating WhatsApp Button** - "Fale Conosco" button (dark theme)
8. **White Theme** - Full white background aesthetic
9. **Mobile Responsive** - All school sections optimized for mobile

### 📋 IN PROGRESS / BLOCKED (Awaiting User Input)
1. **Complete Gallery Modals** - Instagram links and descriptions for all tattoos
2. **More Tattoo Styles** - Additional styles for carousel
3. **More Student Works** - Additional images for school carousel

## Technical Stack
- **Frontend**: React + Tailwind CSS + Shadcn UI
- **Type**: Single Page Application (SPA)
- **Data**: Mock data file (no backend integration)
- **State Management**: React useState for mode toggling (`isSchoolMode`)

## Key Files
- `/app/frontend/src/pages/LandingPage.jsx` - Main UI component (~1200+ lines) - Contains all components for both modes
- `/app/frontend/src/data/mock.js` - All content data for portfolio and school
- `/app/frontend/public/index.html` - Base HTML

## Architecture Notes
- All content managed via `/app/frontend/src/data/mock.js`
- No backend integration - purely frontend
- Mode switching via `isSchoolMode` state variable
- Conditional rendering based on mode state

## Session History
- **Jan 14**: Created full website with all major sections
- **Jan 14**: Fixed mobile responsive issues
- **Jan 15**: Converted to dark theme aesthetic
- **Jan 16**: Created complete Ubiratan School section (white mode)
- **Jan 22**: Updated School Hero to two-column layout (texts left + carousel right)

## Areas Needing Refactoring
The `LandingPage.jsx` file is over 1200 lines. Recommended structure:
- `/app/frontend/src/components/portfolio/` - Portfolio-specific components
- `/app/frontend/src/components/school/` - School-specific components  
- `/app/frontend/src/components/shared/` - Shared components

## Next Tasks (Awaiting User Input)
1. Provide Instagram links/descriptions for gallery modals
2. Provide more tattoo style images
3. Provide more student work images

## Future Enhancements
- Component refactoring for better maintainability
- Backend CMS integration for easier content updates
- Image optimization/lazy loading
- SEO metadata
- Analytics integration
