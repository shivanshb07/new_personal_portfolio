import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AskSB } from "@/components/AskSB";
import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { Loader } from "@/components/Loader";
import { BackToTop, TransitionProvider } from "@/components/Transition";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export const metadata: Metadata = { title: { default: site.title, template: `%s | ${site.firstName} ${site.lastName}` }, description: site.description };

// Applies the saved theme before the first paint, so light mode never flashes dark.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Loader />
        <Background />
        <TransitionProvider>
          <Header />
          {children}
          <footer className="wrap label relative flex flex-wrap justify-between gap-2 border-t border-line pt-6 pb-10">
            <span>
              © {site.year} {site.firstName} {site.lastName}
            </span>
            <BackToTop className="cursor-pointer uppercase hover:text-fg" />
          </footer>
          <AskSB />
        </TransitionProvider>
      </body>
    </html>
  );
}
