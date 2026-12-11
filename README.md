# English Guru — English Learning Program Website

A responsive, animated website for an English learning program, built with React and Vite as a freelance project. Visitors can browse course levels, read features, testimonials and FAQs, and enquire directly over WhatsApp.

**Live demo:** [english-guru-seven.vercel.app](https://english-guru-seven.vercel.app)

## Features

- **Course levels page:** Separate route listing each course level and what it covers
- **Animated landing page:** Hero, features, courses, testimonials, FAQ and call-to-action sections
- **WhatsApp enquiries:** One-click enquiry buttons that open WhatsApp with a pre-filled message
- **Light / dark theme:** Theme toggle backed by React Context
- **Smooth motion:** GSAP animations, Lenis smooth scrolling and Lottie animations
- **Accessibility:** Respects the user's reduced-motion setting through a custom `useReducedMotion` hook
- **Responsive:** Works on mobile, tablet and desktop

## Tech Stack

- **Frontend:** React 18, JavaScript (ES6+), CSS3
- **Build tool:** Vite
- **Animation:** GSAP, Lenis, Lottie
- **Icons:** lucide-react
- **Deployment:** Vercel

## Project Structure

```text
src/
├── Components/     # Hero, Navbar, Courses, Features, Testimonials, Faq, CTA, Footer
│   └── ui/         # ThemeToggle, CustomCursor
├── pages/          # Home, LevelsPage
├── context/        # ThemeContext
├── hooks/          # useGSAP, useLenis, useReducedMotion
├── utils/          # WhatsApp helper
└── Styles/         # Page and global styles
```

## Getting Started

```bash
git clone https://github.com/abhinand-akr/english-guru.git
cd english-guru
npm install
cp .env.example .env    # then add your WhatsApp number
npm run dev
```

### Environment variables

| Variable | Description |
|---|---|
| `VITE_WHATSAPP_NUMBER` | WhatsApp number for enquiries, with country code and no `+` (e.g. `919876543210`) |

## Author

**Abhinand K Rajeevan** · [LinkedIn](https://www.linkedin.com/in/abhinand-k-rajeevan/) · [GitHub](https://github.com/abhinand-akr)
