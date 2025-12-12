# Test Your Knowledge - Quiz Application

A modern, interactive quiz application built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. This application features a beautiful glassmorphism design with smooth animations and full accessibility support.

## 🎯 Features

- **Interactive Quiz Interface**: Navigate through multiple-choice questions with smooth transitions
- **Progress Tracking**: Visual progress indicators showing your current position
- **Results Screen**: View your final score with an elegant results display
- **Smooth Animations**: Powered by Framer Motion for delightful user experience
- **Accessibility**: WCAG 2.1 compliant with proper ARIA labels and keyboard navigation
- **Responsive Design**: Optimized for desktop screens with pixel-perfect design matching
- **Glassmorphism UI**: Modern frosted glass effect with gradient backgrounds

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FRONTEND_THE_WEDDING_COMPANY
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

   Or simply connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `out` directory** to Netlify or use Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify deploy
   ```

## 📁 Project Structure

```
FRONTEND_THE_WEDDING_COMPANY/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Home page
├── components/
│   └── Quiz.tsx             # Main quiz component
├── public/                  # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## 🎨 Design Features

- **Glassmorphism Effect**: Translucent white cards with backdrop blur
- **Gradient Background**: Soft blue gradient from light to white
- **Smooth Transitions**: Page transitions and hover effects
- **Progress Indicators**: Visual dots showing quiz progress
- **Interactive Elements**: Hover states and click animations
- **Typography**: Elegant serif font for headings, sans-serif for body

## ♿ Accessibility Features

- **ARIA Labels**: All interactive elements have proper ARIA labels
- **Keyboard Navigation**: Full keyboard support for navigation
- **Focus Indicators**: Clear focus states for keyboard users
- **Semantic HTML**: Proper use of headings, buttons, and landmarks
- **Screen Reader Support**: Descriptive labels for all actions

## 🎯 Key Features Implemented

1. **Question Navigation**
   - Previous/Next buttons with disabled states
   - Smooth transitions between questions
   - Progress tracking

2. **Answer Selection**
   - Click to select answers
   - Visual feedback for selected answers
   - Answer persistence across navigation

3. **Quiz Submission**
   - Validation to ensure all questions are answered
   - Score calculation
   - Results screen with percentage display

4. **Restart Functionality**
   - "Start Again" button to reset the quiz
   - Smooth state reset

## 📝 Assumptions Made

- Desktop-only design as specified in requirements
- 5 questions in the quiz (can be easily extended)
- Single correct answer per question
- Score calculation based on percentage of correct answers
- All questions must be answered before submission

## ⏱️ Time Spent

- Project Setup: ~30 minutes
- Component Development: ~2 hours
- Styling & Design Matching: ~1.5 hours
- Accessibility Implementation: ~30 minutes
- Testing & Refinement: ~30 minutes
- Documentation: ~30 minutes

**Total**: Approximately 5-6 hours

## 🚀 Performance Optimizations

- Next.js App Router for optimal performance
- Client-side rendering for interactive components
- Optimized animations with Framer Motion
- Minimal bundle size with tree-shaking
- CSS-in-JS with Tailwind for efficient styling

## 📄 License

This project is created as part of a frontend developer assignment.

## 👤 Author

Built with ❤️ for the Frontend Developer Intern position.

---

**Note**: This application is designed for desktop screens only as per the assignment requirements. For mobile responsiveness, additional breakpoints and responsive design patterns would need to be implemented.

