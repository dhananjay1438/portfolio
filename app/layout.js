import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata = {
  title: 'Dhananjay Panage — Generative AI Engineer',
  description:
    'Dhananjay Panage — Generative AI Engineer building production-grade agentic AI systems and event-driven backends. LangGraph · RAG · Multi-Agent Systems · AWS · FastAPI.',
  openGraph: {
    title: 'Dhananjay Panage — Generative AI Engineer',
    description:
      'Building production-grade agentic AI systems and event-driven backends.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
