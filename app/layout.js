import "./globals.css";

import { Fugaz_One, Inter, Roboto } from "next/font/google";
import "./globals.css";

// Load fonts
const inter = Inter({
  subsets: ["latin"],
});

const fugaz = Fugaz_One({
  weight: ["400"], // optional
  subsets: ["latin"],
});

export const metadata = {
  title: "Broodl",
  description: "Track your daily mood every day of the year",
};

export default function RootLayout({ children }) {
  const header = (
    <header className="p-4 sm:p-8 flex items-center justify-between gap-4">
      <h1 className={"text-base sm:text-lg " + fugaz.className}>Broodl</h1>
    </header>
  );

  const footer = <footer>Footer</footer>;

  return (
    <html lang="en">
      <body className="w-full max-w-[1000px] mx-auto text-sm sm:text-base min-h-screen flex flex-col ">
        {header}
        {children}
        {footer}
      </body>
    </html>
  );
}
