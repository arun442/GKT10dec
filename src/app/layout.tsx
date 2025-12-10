import type { Metadata } from "next";
import { Geist, Geist_Mono,Poppins } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import SmoothScroll from "./Components/SmoothScroll";
import localFont from "next/font/local";

const productSans = localFont({
  src: [
    {
      path: "../../public/fonts/fonnts.com-Product_Sans.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/fonnts.com-Product_Sans_Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/fonnts.com-Product_Sans_Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/fonnts.com-Product_Sans_Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/fonnts.com-Product_Sans_Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/fonnts.com-Product_Sans_Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-product-sans",
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
  display:"swap"
})

export const metadata: Metadata = {
  title: "IT Courses with certification - Global Knowledge Technologies",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable}  ${productSans.variable} antialiased`}
      >

        {children}
      </body>

    </html>
  );
}
