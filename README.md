# AI Resume Analyzing Companion

An AI-powered resume analysis tool that helps job seekers optimize their resumes for ATS (Applicant Tracking Systems) and provides personalized improvement suggestions.

## 🚀 Live Demo
[Deployment Link will be here]

## ✨ Features

- **AI Resume Analysis**: Upload your resume in PDF or DOCX format and get an instant ATS score.
- **Skill Detection**: Automatically identifies your key technical and soft skills.
- **Keyword Optimization**: Suggests missing keywords based on common industry requirements.
- **Personalized Feedback**: Provides specific strengths and actionable improvement suggestions.
- **Job Matching**: Helps you find jobs that match your analyzed profile.
- **Dynamic Blog**: Career tips and insights to help you succeed in your job search.
- **Dashboard**: Track your progress, multiple resumes, and job applications.

## 🛠️ Tech Stack

- **Frontend**: [React 18](https://reactjs.org/) with [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/)

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/harshu07-collab/ai-resume-analyzing-companion.git
   cd ai-resume-analyzing-companion
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

3. Start the development server:
   ```sh
   npm run dev
   ```

4. Build for production:
   ```sh
   npm run build
   ```

## 📂 Project Structure

```text
src/
├── components/     # Reusable UI components
│   ├── home/       # Homepage specific sections
│   ├── layout/     # Layout components (Navbar, Footer)
│   ├── pricing/    # Pricing components
│   └── ui/         # Base UI components (shadcn/ui)
├── hooks/          # Custom React hooks
├── lib/            # Utility functions and shared logic
├── pages/          # Main application pages
└── test/           # Test files and configuration
```

## 🚀 Deployment

This project is ready to be deployed on platforms like **Vercel**, **Netlify**, or **GitHub Pages**.

### Deploying to Vercel

1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Vercel will automatically detect Vite and deploy your site.

### Manual Deployment

Run `npm run build` and upload the contents of the `dist/` directory to your web server.

## 📄 License

This project is licensed under the MIT License.
