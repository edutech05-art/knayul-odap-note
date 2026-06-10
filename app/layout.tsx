import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "김나율의 오답노트",
  description: "문제 사진을 올리면 AI가 유사 문제를 만들어줘요!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
