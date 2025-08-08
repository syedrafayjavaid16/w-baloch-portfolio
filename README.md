# Art Portfolio Website

A stunning, elegant portfolio website for showcasing paintings and artwork. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion for beautiful animations.

## ✨ Features

- **Stunning Animations**: Smooth, elegant animations powered by Framer Motion
- **Responsive Design**: Beautiful on all devices - desktop, tablet, and mobile
- **Modern UI**: Clean, elegant design with glass effects and gradients
- **Interactive Gallery**: Filter paintings by category with lightbox modal
- **Contact Form**: Functional contact form with validation
- **Performance Optimized**: Fast loading with Next.js optimization

## 🎨 Design Highlights

- **Elegant Typography**: Playfair Display for headings, Inter for body text
- **Beautiful Color Palette**: Warm primary colors with complementary accents
- **Glass Morphism**: Modern glass effects for navigation and modals
- **Smooth Transitions**: Hover effects and page transitions
- **Gradient Text**: Eye-catching gradient text effects

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd art-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
art-portfolio/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── Navigation.tsx       # Navigation bar with glass effect
│   ├── Hero.tsx            # Hero section with animations
│   ├── Gallery.tsx         # Interactive gallery with filters
│   ├── About.tsx           # About section with stats
│   └── Contact.tsx         # Contact form and information
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── next.config.js          # Next.js configuration
└── tsconfig.json           # TypeScript configuration
```

## 🎯 Customization

### Colors
Edit the color palette in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Your primary color palette
  },
  accent: {
    // Your accent color palette
  }
}
```

### Content
- **Paintings**: Update the paintings array in `components/Gallery.tsx`
- **About Section**: Modify the content in `components/About.tsx`
- **Contact Info**: Update contact details in `components/Contact.tsx`

### Images
Replace the placeholder images with your actual artwork:
- Hero section: Update the background images
- Gallery: Replace with your painting photos
- About section: Add your portrait

## 🛠️ Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Lucide React**: Beautiful icons
- **Google Fonts**: Playfair Display & Inter

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Animation Features

- **Page Load Animations**: Staggered entrance animations
- **Scroll Animations**: Elements animate as they come into view
- **Hover Effects**: Interactive hover states
- **Modal Animations**: Smooth lightbox transitions
- **Background Elements**: Floating animated shapes

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The project can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out!

---

**Created with ❤️ for showcasing beautiful artwork**
