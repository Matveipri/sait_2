# Hogwarts Legacy Landing Page

## Overview

This is a static landing page for Hogwarts Legacy, a Harry Potter-themed video game. The project creates an immersive magical experience through interactive web elements, animated backgrounds, and themed content about the four Hogwarts houses. The site features a modern, responsive design with magical animations, parallax effects, and interactive house selection functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Static HTML/CSS/JavaScript**: Pure vanilla web technologies with no frameworks
- **Single Page Application**: All content contained in one HTML file with section-based navigation
- **Component-based CSS**: Modular CSS with CSS variables for theming and consistent design
- **Responsive Design**: Mobile-first approach with hamburger menu for smaller screens

### Design Patterns
- **CSS Custom Properties**: Centralized theme management through CSS variables for colors and gradients
- **Module Pattern**: JavaScript organized into functional modules for different features (house data, audio, animations)
- **Event-driven Architecture**: User interactions handled through event listeners for smooth navigation and interactivity

### Animation System
- **AOS (Animate On Scroll)**: Third-party library for scroll-triggered animations
- **CSS Animations**: Custom keyframe animations for magical effects like floating fog layers
- **Parallax Effects**: Multiple background layers creating depth and immersion
- **Interactive Elements**: Hover effects and transitions for enhanced user experience

### Content Management
- **Data-driven House System**: JavaScript object containing all house information (traits, colors, descriptions)
- **Dynamic Content Rendering**: House selection dynamically updates content without page reload
- **Smooth Navigation**: JavaScript-powered smooth scrolling between page sections

## External Dependencies

### CSS Libraries
- **Font Awesome 6.0.0**: Icon library for magical symbols and navigation elements
- **AOS (Animate On Scroll) 2.3.1**: Animation library for scroll-triggered effects

### Planned Audio Features
- **Web Audio API**: Native browser API for magical sound effects and background music
- **Audio Context**: Set up for future implementation of interactive sound elements

### Assets and Media
- **Background Images**: Castle backgrounds and magical textures (referenced in CSS)
- **House Themes**: Color schemes and visual elements for each Hogwarts house
- **Custom Fog Effects**: CSS-animated fog layers for atmospheric background