import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://www.happypointcard.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Happy Point | 포인트, 쿠폰, 멤버십, 브랜드 혜택 공식 안내",
    template: "%s | Happy Point",
  },
  description:
    "해피포인트 공식 웹사이트에서 포인트 적립과 사용, 쿠폰, 멤버십, HPP, 브랜드 혜택, 해피오더와 앱 이용 방법을 확인하세요.",
  keywords: [
    "해피포인트",
    "Happy Point",
    "해피포인트 앱",
    "해피오더",
    "HPP",
    "해피포인트 플러스",
    "포인트 적립",
    "포인트 사용",
    "쿠폰",
    "멤버십",
    "상미당 Holdings",
  ],
  alternates: {
    canonical: "/page/main/index.spc",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/page/main/index.spc",
    siteName: "Happy Point",
    title: "Happy Point | 일상의 작은 행복을 하나로 연결하다",
    description:
      "포인트 적립부터 쿠폰, 멤버십, HPP, 브랜드 혜택과 앱 실행 경로까지 해피포인트 공식 안내를 확인하세요.",
    images: [
      {
        url: "/happy-hero-background.png",
        width: 1920,
        height: 1080,
        alt: "해피포인트 앱과 주요 브랜드 혜택",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Point | 포인트, 쿠폰, 멤버십 공식 안내",
    description: "해피포인트 공식 웹사이트에서 포인트와 브랜드 혜택, HPP, 앱 이용 방법을 확인하세요.",
    images: ["/happy-hero-background.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
