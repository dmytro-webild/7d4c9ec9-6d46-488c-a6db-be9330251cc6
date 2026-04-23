import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'Sagheer Barbers Shop | Best Barber in Birmingham',
  description: 'Expert barbers in Birmingham offering quality haircuts, beard trims, and grooming for all ages. Over 20 years experience. Book now!',
  keywords: ["barber Birmingham, barber near me, best barber Birmingham, grooming shop Birmingham"],
  openGraph: {
    "title": "Sagheer Barbers Shop - Birmingham",
    "description": "The trusted barber shop in Birmingham since 2005.",
    "siteName": "Sagheer Barbers Shop"
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
