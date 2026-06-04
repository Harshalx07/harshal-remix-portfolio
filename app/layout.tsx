import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harshal Galande — DevOps Engineer",
  description:
    "DevOps Engineer with 6 months of production experience. CI/CD, Kubernetes, Terraform, AWS, and cloud-native infrastructure.",
  keywords: [
    "Harshal Galande",
    "DevOps Engineer",
    "AWS",
    "Kubernetes",
    "Terraform",
    "CI/CD",
    "Cloud Infrastructure",
  ],
  openGraph: {
    title: "Harshal Galande — DevOps Engineer",
    description:
      "DevOps Engineer with 6 months of production experience. CI/CD, Kubernetes, Terraform, AWS, and cloud-native infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-black text-[#dee2e6]">
        {children}
      </body>
    </html>
  );
}
