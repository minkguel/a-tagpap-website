# A Tagpap & Søn - Website

> Professional roofing company website for A Tagpap ApS (soon to be A Tagpap & Søn)

## 🏢 About

A Tagpap ApS is a Danish roofing company specializing in roofing felt solutions (tagpap). This website showcases their services, projects, and provides an easy way for customers to get in touch.

**Tagdækker virksomhed i Danmark, som er eksperter i løsninger med tagpap.**

---

## 🌐 Project Info

- **Production URL**: https://atagpap.dk
- **Staging URL**: https://a-tagpap-website.vercel.app
- **Repository**: https://github.com/minkguel/a-tagpap-website

---

## 🚀 Tech Stack

This project is built with modern web technologies:

- **Vite** - Fast build tool and dev server
- **React 18** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **React Router** - Client-side routing
- **Web3Forms** - Contact form backend
- **Vercel** - Hosting and deployment

---

## 🛠️ Local Development

### Prerequisites

- Node.js 18+ & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Setup

```bash
# Clone the repository
git clone https://github.com/minkguel/a-tagpap-website.git

# Navigate to project directory
cd a-tagpap-website

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env and add your Web3Forms access key

# Start development server
npm run dev
```

The site will be available at `http://localhost:8080`

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build locally
npm run lint         # Run ESLint
npm test             # Run tests
```

---

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── layout/      # Layout components (Header, Footer, etc.)
│   ├── shared/      # Shared components (ContactForm, etc.)
│   └── ui/          # shadcn/ui components
├── data/            # Site content and configuration
│   └── siteContent.ts
├── pages/           # Page components
│   ├── Forside.tsx
│   ├── OmOs.tsx
│   ├── Ydelser.tsx
│   ├── Projekter.tsx
│   ├── Kontakt.tsx
│   └── Job.tsx
├── lib/             # Utility functions
└── App.tsx          # Main app component with routing
```

---

## 🌍 Deployment

### Vercel (Current)

This project is deployed on Vercel with automatic deployments from the `main` branch.

**Environment Variables Required:**
- `VITE_WEB3FORMS_ACCESS_KEY` - Web3Forms API key for contact form

### Manual Deployment

```bash
# Build the project
npm run build

# The dist/ folder contains the production build
# Deploy the dist/ folder to your hosting provider
```

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here
```

### Contact Form

The contact form uses [Web3Forms](https://web3forms.com) to send emails. To update the recipient email:

1. Create a new access key at https://web3forms.com
2. Update the `VITE_WEB3FORMS_ACCESS_KEY` in your `.env` file
3. Update the environment variable in Vercel

---

## 🎨 Customization

### Update Site Content

Edit `src/data/siteContent.ts` to update:
- Company information
- Services
- Projects
- Contact details
- Social media links

### Styling

- Global styles: `src/index.css`
- Tailwind config: `tailwind.config.ts`
- Component styles: Inline with Tailwind classes

---

## 📝 License

This project is proprietary and confidential. All rights reserved by A Tagpap ApS.

---

## 🤝 Support

For technical issues or questions, contact the development team.

For business inquiries, visit [atagpap.dk](https://atagpap.dk) or call the number listed on the website.