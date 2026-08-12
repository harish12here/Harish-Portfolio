import { Montserrat, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Harish G | Full Stack Developer",
  description: "A Full Stack Developer building premium, high-performance digital experiences.",
  keywords: ["Harish G", "Full Stack Developer", "MERN Stack", "Next.js", "React", "Node.js", "Portfolio"],
  authors: [{ name: "Harish G" }],
  creator: "Harish G",
  icons: {
    icon: "/assets/images/Harish Image.jpeg",
    apple: "/assets/images/Harish Image.jpeg",
  },
  openGraph: {
    title: "Harish G | Full Stack Developer",
    description: "A Full Stack Developer building premium, high-performance digital experiences.",
    url: "https://github.com/harish12here",
    siteName: "Harish G Portfolio",
    images: [
      {
        url: "/assets/images/Harish Image.jpeg",
        width: 800,
        height: 600,
        alt: "Harish G Profile",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harish G | Full Stack Developer",
    description: "A Full Stack Developer building premium, high-performance digital experiences.",
    images: ["/assets/images/Harish Image.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} antialiased dark`}
      suppressHydrationWarning
    >
      <body 
        className="font-sans min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-500"
        suppressHydrationWarning
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
