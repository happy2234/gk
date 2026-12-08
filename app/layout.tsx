import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Gaurav Kumar — Machine Learning for Environmental Forecasting",
    template: "%s · Gaurav Kumar",
  },
  description:
    "Gaurav Kumar, M.Tech (AI & ML) student at Manav Rachna. Research on probabilistic forecasting of stubble-smoke transport over Delhi-NCR. Applying for funded PhD positions.",
  metadataBase: new URL("https://gkumar-research.vercel.app"),
  openGraph: { type: "website", siteName: "Gaurav Kumar", locale: "en_US" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`} suppressHydrationWarning>
      <body className="min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a>
          <div className="mx-auto max-w-[1080px] px-6 lg:px-10 py-8 lg:py-14 lg:grid lg:grid-cols-[250px_1fr] lg:gap-14">
            <Sidebar />
            <div className="min-w-0">
              <TopNav />
              <main id="main-content" className="pt-8">
                {children}
              </main>
              <footer className="mt-20 pt-6 border-t text-[13px] muted" style={{ borderColor: "var(--rule)" }}>
                © {new Date().getFullYear()} Gaurav Kumar
              </footer>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
