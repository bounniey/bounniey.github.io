import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barney - AI Agent Engineer",
  description: "Barney 的求职向个人网站，展示关于、技能、项目与合作信息。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" className="h-full antialiased">
      <body>{children}</body>
    </html>
  );
}
