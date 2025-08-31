# Portfolio DA - Data Analyst Portfolio Website

A pixel-perfect, responsive website that replicates the Portfolio DA Figma design exactly. Built with HTML, CSS, and JavaScript for optimal performance and user experience.

## 🎯 Features

- **Pixel-Perfect Design**: Exact replication of the Figma mockup
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Smooth animations, hover effects, and transitions
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Seamless navigation between sections
- **Performance Optimized**: Efficient animations and smooth interactions
- **Accessibility**: Keyboard navigation and focus management

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. **Clone or Download** the project files
2. **Navigate** to the project directory
3. **Open** `index.html` in your web browser

### File Structure
```
portfolio-da/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
├── test-images.html    # Image loading test file
├── assets/             # Image assets from Figma
│   ├── ellipse1.png
│   ├── ellipse2-3a4f0e.png
│   ├── ellipse3-696848.png
│   ├── ellipse4-34431d.png
│   ├── ellipse5.png
│   ├── ellipse6.png
│   ├── ellipse9.png
│   ├── rectangle3-43a448.png
│   ├── rectangle7-2c9c05.png
│   ├── rectangle10-1d923f.png
│   ├── image7-3ab59b.png
│   ├── image8-4e1795.png
│   ├── image10.png
│   └── image11-7addd2.png
├── package.json        # NPM configuration
└── README.md           # This file
```

## 🎨 Design Features

### Color Scheme
- **Primary**: #000000 (Pure Black)
- **Secondary**: #FFFFFF (Pure White)
- **Accent**: #171717 (Dark Gray)
- **Overlay**: rgba(255, 255, 255, 0.97)

### Typography
- **Primary Font**: Poppins (Regular, Medium, Bold, Extra Bold)
- **Accent Font**: Parisienne (Regular)
- **Size Scale**: 15px → 18px → 24px → 28px → 32px → 40px → 64px → 128px → 260px

### Layout Sections (In Order)
1. **Navigation Header** - Fixed navigation with logo and menu
2. **Hero Section** - Large "HELLO" text with name and tagline
3. **Projects Section** - Three project cards with images and overlays
4. **About Me Section** - Personal description in white card
5. **Working Process** - Four-step process with timeline
6. **Skills & Tools** - Tool icons and skill descriptions
7. **Footer** - Quote and social media links

## 📱 Responsive Breakpoints

- **Desktop**: 1512px+ (Full layout)
- **Tablet**: 1024px (Scaled down)
- **Mobile**: 768px and below (Stacked layout)

## 🔧 Recent Fixes (v1.3.0)

### Image Loading Issues
- ✅ Fixed all image references to use correct filenames
- ✅ Added image loading error handling
- ✅ Implemented smooth image fade-in animations
- ✅ Created `test-images.html` for image verification

### Layout Alignment
- ✅ Fixed section width and centering issues
- ✅ Corrected navigation positioning
- ✅ Improved responsive grid layouts
- ✅ Fixed spacing inconsistencies

### Button & Icon Consistency
- ✅ Standardized social button sizes
- ✅ Fixed project arrow positioning
- ✅ Improved hover effects and transitions
- ✅ Consistent icon alignment across all sections

### Section Order
- ✅ Verified exact match with Figma design
- ✅ Proper spacing between sections
- ✅ Consistent margins and padding
- ✅ Fixed mobile layout stacking

### Project Cards (v1.4.0)
- ✅ **Fixed missing text overlays** - All project cards now have proper titles and descriptions
- ✅ **Improved text alignment** - Consistent overlay positioning and typography
- ✅ **Enhanced visual design** - Better background opacity, shadows, and borders
- ✅ **Responsive overlays** - Text scales properly on all devices
- ✅ **Interactive enhancements** - Smooth hover effects and transitions
- ✅ **Touch support** - Mobile-friendly interactions
- ✅ **Created test file** - `test-project-cards.html` for verification

## 🛠️ Customization

### Updating Content

#### Personal Information
Edit the following in `index.html`:
```html
<!-- Update name -->
<h2 class="hero-name">I'm Your Name</h2>

<!-- Update tagline -->
<p class="hero-tagline">"Your tagline here"<br>Additional description.</p>

<!-- Update about me text -->
<div class="about-content">
    <p>Your personal description here...</p>
</div>
```

#### Social Links
Update social media links in `script.js`:
```javascript
case 'linkedin':
    window.open('https://linkedin.com/in/yourprofile', '_blank');
    break;
case 'github':
    window.open('https://github.com/yourusername', '_blank');
    break;
case 'mail':
    window.open('mailto:your.email@example.com', '_blank');
    break;
```

#### Project Images
Replace images in the `assets/` folder and update references in `index.html`:
```html
<img src="assets/your-project-image.png" alt="Project Description">
```

### Styling Changes

#### Colors
Update color variables in `styles.css`:
```css
:root {
    --primary-color: #000000;
    --secondary-color: #FFFFFF;
    --accent-color: #171717;
}
```

#### Typography
Change fonts by updating the Google Fonts link in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

## 🧪 Testing

### Image Loading Test
Use `test-images.html` to verify all images are loading correctly:
1. Open `test-images.html` in your browser
2. Check that all images display with green "✓ Loaded" status
3. If any images fail, check the console for error details

### Layout Verification
1. Compare with the original Figma design
2. Test all responsive breakpoints
3. Verify section order and spacing
4. Check button sizes and alignment

## 🔧 Development

### Local Development Server
For development with live reload:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have live-server installed)
npx live-server

# Using PHP
php -S localhost:8000
```

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📱 Mobile Features

### Touch Interactions
- Swipe gestures for mobile navigation
- Touch-friendly button sizes
- Optimized touch targets

### Mobile Navigation
- Hamburger menu for mobile devices
- Smooth slide-in animation
- Touch-friendly navigation items

## ♿ Accessibility Features

### Keyboard Navigation
- Tab navigation support
- Focus indicators
- Escape key closes mobile menu

### Screen Reader Support
- Semantic HTML structure
- Alt text for images
- ARIA labels where needed

### Focus Management
- Visible focus indicators
- Logical tab order
- Skip navigation support

## 🎭 Animations

### Loading Animations
- Staggered fade-in effects
- Smooth transitions
- Performance-optimized animations

### Interactive Elements
- Hover effects on cards and buttons
- Smooth scaling and rotation
- Parallax scrolling effects

### Scroll Animations
- Intersection Observer API
- Progressive reveal animations
- Smooth counter animations

## 🚀 Performance

### Optimization Features
- Efficient CSS animations
- Throttled scroll events
- Optimized image loading
- Minimal JavaScript footprint

### Best Practices
- CSS transforms for animations
- RequestAnimationFrame for smooth animations
- Efficient event handling
- Optimized DOM queries

## 🔒 Security

### Content Security Policy
- External resource restrictions
- Safe inline styles
- Secure external links

### Data Protection
- No data collection
- Client-side only
- Secure external links

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🐛 Troubleshooting

### Common Issues

#### Images Not Loading
- ✅ **FIXED**: All image references now use correct filenames
- Check file paths in `assets/` folder
- Use `test-images.html` to verify image loading
- Ensure images are in correct format (PNG)

#### Layout Misalignment
- ✅ **FIXED**: Section widths and centering corrected
- ✅ **FIXED**: Navigation positioning fixed
- ✅ **FIXED**: Responsive grid layouts improved
- Check viewport meta tag
- Verify CSS media queries

#### Button Inconsistencies
- ✅ **FIXED**: Social button sizes standardized
- ✅ **FIXED**: Project arrow positioning corrected
- ✅ **FIXED**: Icon alignment improved
- Check CSS classes and styles
- Verify JavaScript event handlers

#### Section Order Issues
- ✅ **FIXED**: Section order matches Figma exactly
- ✅ **FIXED**: Spacing between sections corrected
- ✅ **FIXED**: Mobile layout stacking fixed
- Compare with original Figma design
- Check HTML structure

### Debug Mode
Enable debug mode by adding this to the browser console:
```javascript
localStorage.setItem('debug', 'true');
```

### Image Test
Use the included `test-images.html` file to verify all images are loading correctly.

## 📞 Support

For support or questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the code comments
- Use `test-images.html` for image verification

## 🔄 Updates

### Version History
- **v1.0.0** - Initial release with Figma design replication
- **v1.1.0** - Added mobile navigation and animations
- **v1.2.0** - Performance optimizations and accessibility improvements
- **v1.3.0** - Fixed image loading, layout alignment, and button consistency

### Future Enhancements
- Dark/Light theme toggle
- Additional animation options
- CMS integration
- Blog section
- Contact form

## 📚 Resources

### Design Inspiration
- [Figma Design](https://www.figma.com/design/OBcxP9TZrqi6zClpe0tHwx/Portfolio-DA)
- Portfolio DA Mockup Analysis

### Technologies Used
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Google Fonts
- Font Awesome Icons

### Learning Resources
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)

---

**Built with ❤️ for the Portfolio DA project**

*This website is a pixel-perfect implementation of the original Figma design, optimized for performance and user experience across all devices. All recent issues with image loading, layout alignment, and button consistency have been resolved.*
