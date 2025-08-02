# 🌟 NGO Website - Modern & Responsive

> A beautiful, modern, and mobile-responsive website for non-profit organizations built with React, Vite, and Tailwind CSS.

![NGO Website Preview](https://img.shields.io/badge/Status-Ready-brightgreen?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.1.0-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.11-06B6D4?style=for-the-badge&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7.0.4-646CFF?style=for-the-badge&logo=vite)

## ✨ Features

### 🎨 **Design & UI**
- **Modern Design**: Clean, professional interface with warm color scheme
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Color Palette**: Teal, green, yellow, and white for a welcoming feel
- **Typography**: Modern, readable fonts with proper hierarchy
- **Animations**: Smooth transitions, hover effects, and interactive elements
- **Card-based Layout**: Clean spacing with rounded corners and shadows

### 📱 **Pages & Sections**

#### **Homepage**
- 🚀 **Hero Section**: Full-screen gradient background with compelling CTA buttons
- 📖 **About Us**: 2-column layout with mission/vision cards
- 📝 **Volunteer Form**: Integrated application form with validation
- 💬 **Testimonials**: Interactive cards with ratings from volunteers/beneficiaries
- 🔔 **Call to Action**: Strong conversion-focused section
- 🌐 **Navigation**: Fixed header with logo and smooth navigation
- 🦶 **Footer**: Comprehensive footer with social links and site information

#### **Additional Pages**
- 🔐 **Login/Signup**: Modern authentication forms with gradient backgrounds
- 👥 **Volunteer Application**: Comprehensive form with multi-step process explanation
- ℹ️ **About**: Detailed organization information with team, values, and impact statistics

### 🛠 **Technical Features**
- **React 19.1.0**: Latest React with modern hooks and components
- **Vite**: Lightning-fast development server and build tool
- **Tailwind CSS 4.1.11**: Utility-first CSS framework for rapid styling
- **React Router**: Client-side routing for seamless navigation
- **Form Management**: Built-in state management for all forms
- **Component Architecture**: Modular, reusable components
- **TypeScript Support**: Ready for TypeScript integration

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd NGO
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Windows PowerShell Users
If you encounter execution policy issues:

1. **Run PowerShell as Administrator**
2. **Set execution policy**
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. **Run the development server**
   ```bash
   npm run dev
   ```

## 📦 Build & Deploy

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy Options
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop `dist` folder
- **GitHub Pages**: Use GitHub Actions
- **AWS S3**: Upload `dist` folder to S3 bucket

## 🗂 Project Structure

```
NGO/
├── public/
│   ├── vite.svg              # Logo/favicon
│   └── index.html            # HTML template
├── src/
│   ├── components/           # Reusable components
│   │   ├── Navbar.jsx       # Navigation component
│   │   ├── Footer.jsx       # Footer component
│   │   └── VolunteerForm.jsx # Volunteer form
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Homepage
│   │   ├── About.jsx        # About page
│   │   ├── Login.jsx        # Login page
│   │   └── Signup.jsx       # Registration page
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # App entry point
│   └── index.css            # Global styles
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🎨 Color Scheme

| Color | Hex Code | Usage |
|-------|----------|-------|
| **Teal** | `#14B8A6` | Primary brand color, buttons, links |
| **Green** | `#22C55E` | Secondary color, success states |
| **Yellow** | `#F59E0B` | Accent color, highlights, CTAs |
| **White** | `#FFFFFF` | Background, cards, clean spaces |
| **Gray** | `#6B7280` | Text, subtle elements |

## 🧩 Key Components

### Navigation (`Navbar.jsx`)
- Fixed position header
- Logo and navigation links
- Mobile-responsive design
- Smooth hover transitions

### Homepage (`Home.jsx`)
- Hero section with gradient background
- About section with mission/vision
- Volunteer form integration
- Testimonial cards
- Call-to-action section

### Forms
- **Login**: Email/password authentication
- **Signup**: User registration with validation
- **Volunteer**: Comprehensive application form

### Footer (`Footer.jsx`)
- Multi-column layout
- Social media links
- Quick navigation
- Contact information

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoints**: 
  - Mobile: `< 768px`
  - Tablet: `768px - 1024px`
  - Desktop: `> 1024px`
- **Grid System**: CSS Grid and Flexbox for layouts
- **Touch Friendly**: Appropriate button sizes and spacing

## 🔧 Customization

### Colors
Update colors in `tailwind.config.js` or use Tailwind's built-in color palette.

### Content
Modify text content directly in component files:
- Hero headlines in `Home.jsx`
- About information in `About.jsx`
- Contact details in `Footer.jsx`

### Logo
Replace `public/vite.svg` with your organization's logo.

### Styling
Customize components using Tailwind classes or add custom CSS in `index.css`.

## 📋 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Support

For questions or support:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first approach
- **Vite** for the fast development experience
- **Heroicons** for beautiful SVG icons
- **Community** for inspiration and feedback

---

<div align="center">
  <p><strong>Built with ❤️ for making a difference</strong></p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>
