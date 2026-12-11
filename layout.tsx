import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free English Tutor | Learn without an account",
  description: "Free English practice for listening, speaking, reading and writing from A1 to C2. No account or sign-in required.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="h-full"><body className="min-h-full antialiased">{children}</body></html>;
}
