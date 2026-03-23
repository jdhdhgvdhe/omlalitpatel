# 🚀 Om Patel - 3D Portfolio Website

A stunning, modern portfolio website built with React, Three.js, and Framer Motion featuring premium 3D animations, glassmorphism UI, and smooth micro-interactions.

## ✨ Features

- **🎨 Premium Design**: Vibrant color gradients, glassmorphism effects, and modern aesthetics
- **🌊 3D Background**: Interactive 3D elements using React Three Fiber
- **💫 Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **📱 Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **⚡ Performance Optimized**: Lazy loading and code splitting
- **🎯 SEO Ready**: Proper meta tags and semantic HTML
- **📧 Contact Form**: Integrated with Formspree for email submissions

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Framer Motion** - Animation library
- **React Type Animation** - Typing animation effect
- **React Icons** - Icon library

## 📦 Installation

1. Clone the repository or navigate to the project directory:
```bash
cd "d:\3dprotofolio\make 3d website"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 📂 Project Structure

```
src/
├── components/
│   ├── Background3D.jsx    # 3D animated background
│   ├── Navbar.jsx          # Navigation with scroll progress
│   ├── Hero.jsx            # Hero section with typing animation
│   ├── About.jsx           # About section with skills
│   ├── Education.jsx       # Education timeline
│   ├── Services.jsx        # Services grid
│   ├── Projects.jsx        # Projects with filtering
│   ├── Contact.jsx         # Contact form
│   └── Footer.jsx          # Footer with social links
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles & design system
```

## 🎨 Design System

### Color Palette
- **Primary Background**: `#0a0e27` (Deep navy)
- **Secondary Background**: `#151932` (Dark blue)
- **Accent Primary**: `#00f5ff` (Cyan)
- **Accent Secondary**: `#7b2ff7` (Purple)
- **Text Primary**: `#ffffff` (White)
- **Text Secondary**: `#b8c5d6` (Light blue-gray)

### Typography
- **Primary Font**: Poppins
- **Secondary Font**: Outfit

## 📧 Contact Form Setup

The contact form uses Formspree. To use your own Formspree endpoint:

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Replace the form ID in `src/components/Contact.jsx`:
```javascript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

## 🌟 Sections

1. **Home** - Hero section with typing animation
2. **About** - Personal details and technical skills
3. **Education** - Educational background timeline
4. **Services** - 13 services offered
5. **Projects** - 8 projects with filtering
6. **Contact** - Contact form and information
7. **Footer** - Social links and copyright

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Performance Features

- Lazy loading of components
- Code splitting
- Optimized 3D rendering
- Smooth scroll behavior
- Efficient animations

## 📄 License

Copyright © 2025 by Om Patel | All Rights Reserved

## 👤 Author

**Om Patel**
- Email: omlalitpatel@gmail.com
- Phone: +91 6351304517
- Location: Anand, Gujarat, India
- Facebook: [Om Patel](https://www.facebook.com/share/155ijtJfCP)
- Telegram: [@omlalitpatel](https://t.me/omlalitpatel)
- Instagram: [@omp___18](https://www.instagram.com/omp___18)

---

**Built with ❤️ using React, Three.js, and Framer Motion**
