import type { Metadata } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import "./globals.css";


const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Data Pulse Info Tech",
  description:
    "We offer expert-led software training and hands-on experience in the latest technologies. Our courses range from beginner to advanced levels.",
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        
      </head>
      
      <body
        className={`${poppins.variable} ${openSans.variable} bg-[#ffffff] font-openSans antialiased`}
      >
        {children}
    
      </body>
    </html>
  );
}
