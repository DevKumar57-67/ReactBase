# Design Guidelines for Basic React.js App

## Design Approach
**System-Based Approach**: Material Design adaptation for a clean, modern developer-focused experience that emphasizes functionality and clarity.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 219 78% 51% (vibrant blue)
- Background: 0 0% 98% (near white)
- Surface: 0 0% 100% (pure white)
- Text: 220 13% 18% (dark gray)
- Border: 220 13% 91% (light gray)

**Dark Mode:**
- Primary: 217 91% 60% (bright blue)
- Background: 222 84% 5% (deep dark)
- Surface: 217 33% 10% (elevated dark)
- Text: 210 40% 98% (near white)
- Border: 217 33% 17% (subtle border)

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Headings**: 600 weight, sizes from text-xl to text-4xl
- **Body**: 400 weight, text-base and text-sm
- **Code**: JetBrains Mono for technical content

### Layout System
- **Spacing Units**: Consistent use of 4, 8, 16, 24 pixel increments (p-1, p-2, p-4, p-6)
- **Container**: Max width of 1200px with responsive padding
- **Grid**: CSS Grid and Flexbox for responsive layouts

### Component Library

**Navigation:**
- Clean header with minimal branding
- Simple navigation links with hover states
- Responsive mobile menu

**Content Sections:**
- Hero section with centered content
- Feature cards with subtle shadows
- Clean typography hierarchy

**Interactive Elements:**
- Primary buttons with Material Design elevation
- Form inputs with floating labels
- Subtle hover animations (200ms transitions)

**Layout Components:**
- Responsive grid system
- Card-based content organization
- Generous whitespace for clarity

### Visual Treatment
- **Minimalist aesthetic** focusing on content and functionality
- **Subtle shadows** for depth without distraction
- **Clean borders** using the defined border colors
- **Consistent spacing** following the 4px grid system

### Accessibility
- Full dark/light mode support across all components
- High contrast ratios meeting WCAG standards
- Focus indicators for keyboard navigation
- Semantic HTML structure

This design system provides a solid foundation for a professional React application while maintaining flexibility for future feature additions.