import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import ClientWrapper from "./ClientWrapper";
import ThemeToggle from "./components/ThemeToggle";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NODE_ENV === "production"
      ? "https://john-portfolio-mu.vercel.app"
      : "http://localhost:3000",
  ),
  title: "John Salama | Senior Full Stack Engineer",
  description:
    "Senior full stack engineer building AI platforms and production web and mobile products with React, Node.js and Python. Portfolio of projects including Madmaj, RealSoftHouse and AirAware.",
  keywords: [
    "John Salama",
    "Software Engineer",
    "Full-Stack Developer",
    "React",
    "Node.js",
    "JavaScript",
    "TypeScript",
    "MERN Stack",
    "Python",
    "FastAPI",
    "AI Engineer",
    "LangGraph",
  ],
  authors: [{ name: "John Salama Beshay" }],
  creator: "John Salama Beshay",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://john-portfolio-mu.vercel.app",
    title: "John Salama | Senior Full Stack Engineer",
    description:
      "Senior full stack engineer building AI platforms and production web and mobile products with React, Node.js and Python. Portfolio of projects including Madmaj, RealSoftHouse and AirAware.",
    siteName: "John Salama Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "John Salama | Senior Full Stack Engineer",
    description:
      "Senior full stack engineer building AI platforms and production web and mobile products with React, Node.js and Python. Portfolio of projects including Madmaj, RealSoftHouse and AirAware.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Runs before React loads. Mirrors getInitialTheme() in context/ThemeContext.tsx:
// saved choice first, then the system preference.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}var r=document.documentElement;if(t==='dark'){r.classList.add('dark');}else{r.classList.remove('dark');}r.style.colorScheme=t;}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Set the theme before the first paint so a dark-mode visitor never sees a light flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100`}
        suppressHydrationWarning
      >
        <ClientWrapper>
          {/* Theme Toggle - Fixed Position */}
          <div className="fixed top-4 right-4 z-50">
            <ThemeToggle />
          </div>
          {children}
        </ClientWrapper>
      </body>
    </html>
  );
}
