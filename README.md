# Cinematic Landing Page Reveal Animation

A stunning cinematic animated landing page featuring smooth reveal animations powered by GSAP (GreenSock Animation Platform). This project showcases a modern, elegant landing page with preloader counter, text splitting animations, and smooth transitions.

## 🎨 Features

- **Cinematic Preloader**: Animated counter from 0-100 with smooth transitions
- **Text Splitting Animations**: Characters and words animate in with staggered effects
- **Hero Image Reveal**: Dynamic clip-path animation revealing the hero image
- **Progress Bar**: Animated progress indicator during page load
- **Responsive Design**: Fully responsive layout that adapts to different screen sizes
- **Smooth Animations**: Custom easing functions for natural motion

## 🚀 Tech Stack

- **GSAP 3.13.0**: Professional animation library
- **Vite**: Fast build tool and dev server
- **Vanilla JavaScript**: No framework dependencies

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/cinematic-landing-page-reveal.git
cd cinematic-landing-page-reveal
```

2. Install dependencies:
```bash
npm install
```

## 🛠️ Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📤 Deployment to GitHub Pages

1. Build the project:
```bash
npm run build
```

2. Deploy to GitHub Pages:
```bash
npm run deploy
```

This will automatically build the project and deploy it to the `gh-pages` branch.

### Manual Deployment

If you prefer to deploy manually:

1. Build the project: `npm run build`
2. Push the `dist` folder to the `gh-pages` branch
3. Enable GitHub Pages in your repository settings

**Note**: Make sure to update the `base` path in `vite.config.js` to match your repository name if it's different from `cinematic-landing-page-reveal`.

## 📁 Project Structure

```
start/
├── images/
│   └── hero.jpg          # Hero background image
├── scripts/
│   └── script.js         # Main animation logic
├── styles/
│   └── styles.css        # All styles
├── index.html            # Main HTML file
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md            # This file
```

## 🎯 Usage

The landing page automatically starts animations on page load. The sequence includes:

1. Preloader counter animation (0-100)
2. Counter scale and fade out
3. Progress bar animation
4. Hero image reveal with clip-path
5. Text character animations (header)
6. Navigation and footer word animations

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `styles/styles.css`:
```css
:root {
  --base-100: #fff;    /* Primary text color */
  --base-200: #3a3a3a; /* Secondary color */
  --base-300: #0f0f0f; /* Background color */
}
```

### Adjusting Animation Timing

Modify the duration and easing values in `scripts/script.js`:
```javascript
tl.to(element, {
  duration: 3,        // Animation duration in seconds
  ease: "power3.out" // Easing function
});
```

### Custom Easing

The project includes a custom "hop" easing function:
```javascript
CustomEase.create("hop", "0.9, 0, 0.1, 1");
```

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Credits

Inspired by cinematic landing page designs and GSAP animation techniques.

---

**Repository Name**: `cinematic-landing-page-reveal`

**Repository Description**: A cinematic animated landing page with reveal animations using GSAP - featuring preloader, text splitting, and smooth transitions

