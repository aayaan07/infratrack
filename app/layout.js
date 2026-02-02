import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

import { ComplaintProvider } from "@/context/ComplaintContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "University Portal",
  description: "Student and Authority Management Portal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={cn(inter.className, "min-h-screen bg-background antialiased")}>
        <ComplaintProvider>
          {children}
        </ComplaintProvider>
      </body>
    </html>
  );
}
