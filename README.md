# Portfolio - Moutie Ben Amor

A modern, responsive portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- ⚡ **Next.js 14** - Latest version with App Router
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🎭 **Framer Motion** - Smooth animations and transitions
- 📱 **Fully Responsive** - Works on all devices
- 🎯 **TypeScript** - Type-safe code
- 🌈 **Modern UI** - Glass morphism effects and gradients
- ⚡ **Performance Optimized** - Fast loading and smooth interactions

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Navigation component
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Projects.tsx     # Projects showcase
│   ├── Skills.tsx       # Skills section
│   ├── Contact.tsx      # Contact form
│   └── Footer.tsx       # Footer component
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## 🎨 Customization

### Colors
Edit the color scheme in `tailwind.config.ts`:
```typescript
colors: {
  primary: { ... },
  secondary: { ... },
}
```

### Content
Update your personal information in the component files:
- `components/Hero.tsx` - Name and tagline
- `components/About.tsx` - About section
- `components/Projects.tsx` - Your projects
- `components/Skills.tsx` - Your skills
- `components/Contact.tsx` - Social links and contact info

## 📝 Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **React Intersection Observer** - Scroll animations

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
- **Netlify**: Connect your Git repository
- **Railway**: Deploy with Docker
- **AWS/Azure**: Use their deployment services

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Moutie Ben Amor**
- UI/UX Designer & n8n Automation Developer
- Based in Tunisia

---

Built with ❤️ using Next.js
