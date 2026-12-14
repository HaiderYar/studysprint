import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${sourceSerif.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <header className="border-b border-line bg-card">
          <div className="mx-auto flex max-w-2xl items-center px-5 py-3">
            <Link href="/" className="text-lg font-bold tracking-tight">
              StudySprint
            </Link>
          </div>
        </header>
        <div className="mx-auto w-full max-w-2xl flex-1 px-5 py-10">{children}</div>
      </body>
    </html>
  );
}
