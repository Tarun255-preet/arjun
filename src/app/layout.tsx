import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ARJUN | Haryana's Intelligent Future",
  description: "Advancing Haryana through Resilient Jobs, Urban Air Quality, and Next-Gen Skills. A pioneering AI council initiative by the Government of Haryana.",
  keywords: ["ARJUN", "Haryana", "AI", "Sustainability", "Clean Air", "Jobs", "Skills", "HCASDP"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
