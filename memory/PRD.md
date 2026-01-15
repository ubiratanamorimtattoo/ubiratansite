# Ubiratan Studio - Portfolio Website PRD

## Original Problem Statement
Build a single-page portfolio website for "Ubiratan Studio" (tattoo studio). The site should showcase the studio's work, the tattoo school, and provide contact information with a premium, artistic aesthetic.

## User Personas
- **Tattoo Enthusiasts**: People looking for high-quality tattoo work in São Paulo
- **Tattoo School Prospects**: People interested in learning the art of tattooing
- **General Visitors**: People researching tattoo studios

## Core Requirements

### ✅ COMPLETED
1. **Hero Section with Video Carousel** - Multi-slide video carousel showcasing studio work
2. **Main Tattoo Gallery** - Grid layout with 6 tattoos (modals with Instagram embeds and descriptions)
3. **"Other Styles" Carousel** - Horizontal carousel for different tattoo styles
4. **Tattoo School Section** - Dedicated section with video banner and student work carousel
5. **About Section** - Studio history, achievements, and philosophy
6. **360° Virtual Tour** - Embedded Google Street View tour
7. **Location Section** - Interactive color map with address
8. **Contact Information** - Phone, WhatsApp, Email, Instagram, Facebook links
9. **Mobile Responsive** - All sections optimized for mobile devices
10. **High-Quality Video Banners** - All hero videos converted to 1080p HD MP4 format
11. **Floating WhatsApp Button** - Fixed "Agendar Consulta" button in bottom-right corner

### 📋 IN PROGRESS / BLOCKED
1. **Complete Gallery** - 6 more images needed (user to provide)
2. **More Tattoo Styles** - Additional styles for carousel (user to provide)
3. **Iguana Modal Data** - Instagram link and description needed (user to provide)

## Technical Stack
- **Frontend**: React + Tailwind CSS + Shadcn UI
- **Type**: Single Page Application (SPA)
- **Data**: Mock data file (no backend integration)
- **Video Processing**: FFmpeg for format conversion

## Key Files
- `/app/frontend/src/pages/LandingPage.jsx` - Main UI component (~800 lines)
- `/app/frontend/src/data/mock.js` - All content data
- `/app/frontend/public/` - Video assets

## Architecture Notes
- All content is managed via `/app/frontend/src/data/mock.js`
- No backend integration - purely frontend
- Videos are self-hosted in `/public/` folder
- User-provided .MOV files require FFmpeg conversion to MP4

## Video Conversion Standard
When handling user-uploaded videos, use:
```bash
ffmpeg -i input.mov -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,format=yuv420p" -c:v libx264 -preset slow -crf 18 -b:v 4000k -an output.mp4
```

## Session History
- **Jan 14**: Created full website with all major sections
- **Jan 14**: Fixed mobile responsive issues
- **Jan 14**: Improved school video banner quality to HD
- **Jan 15**: Improved all 3 hero banner videos to HD 1080p MP4 format

## Next Tasks (Awaiting User)
1. Provide 6 more gallery images
2. Provide more tattoo style images/names
3. Provide Iguana tattoo Instagram link and description

## Future Enhancements
- Backend CMS integration for easier content updates
- Image optimization/lazy loading
- SEO metadata
- Analytics integration
