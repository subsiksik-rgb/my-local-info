import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "우리 동네 생활 정보 - 성남시 소식",
  description: "성남시의 최신 행사, 축제, 지원금 혜택 정보를 한눈에 확인하세요. 공공데이터와 AI가 제공하는 유용한 동네 소식!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-amber-50/20 text-zinc-900 font-sans">{children}</body>
    </html>
  );
}
