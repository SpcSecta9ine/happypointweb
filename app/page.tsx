/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from "react";

const HP_SITE = "https://www.happypointcard.com";

function hpUrl(path: string) {
  return `${HP_SITE}${path}`;
}

const siteLinks = {
  answers: { label: "공식 답변", href: "#answers" },
  home: { label: "공식 홈", href: hpUrl("/page/main/index.spc") },
  point: { label: "해피포인트란?", href: hpUrl("/page/presentation/point.spc") },
  membership: { label: "해피포인트 멤버십", href: hpUrl("/page/presentation/membership.spc") },
  app: { label: "해피포인트 앱", href: hpUrl("/page/presentation/app.spc") },
  card: { label: "해피포인트 카드", href: hpUrl("/page/presentation/card.spc?code=mo") },
  physicalCard: { label: "실물 카드", href: hpUrl("/page/presentation/card.spc") },
  brandBenefit: { label: "상미당 Holdings 브랜드 적립사용처", href: hpUrl("/page/presentation/brand.spc") },
  brandDay: { label: "브랜드 데이", href: hpUrl("/page/presentation/brand.spc?code=day") },
  alliance: { label: "제휴사 안내", href: hpUrl("/page/alliance/corporation.spc") },
  allianceCard: { label: "제휴카드", href: hpUrl("/page/alliance/card.spc") },
  donation: { label: "해피포인트 기부", href: hpUrl("/page/donation/intro.spc") },
  store: { label: "매장찾기", href: hpUrl("/page/store/search.spc") },
  myPoint: { label: "My 포인트", href: hpUrl("/page/mypage/my-point.spc") },
  myCard: { label: "My 카드", href: hpUrl("/page/mypage/card/password.spc") },
  cardRegister: { label: "카드등록", href: hpUrl("/page/mypage/card/register.spc") },
  memberInfo: { label: "회원정보", href: hpUrl("/page/member-info/index.spc") },
  qna: { label: "Q&A", href: hpUrl("/page/customer/qna.spc") },
  faq: { label: "FAQ", href: hpUrl("/page/customer/faq.spc") },
  notice: { label: "공지사항", href: hpUrl("/page/customer/notice-list.spc") },
  term: { label: "회원이용약관", href: hpUrl("/page/customer/term.spc") },
  privacy: { label: "개인정보처리방침", href: hpUrl("/page/customer/term.spc?no=2") },
  financeTerm: { label: "전자금융거래 이용약관", href: hpUrl("/page/customer/term.spc?no=7") },
  locationTerm: { label: "위치기반 서비스 이용약관", href: hpUrl("/page/customer/term.spc?no=3") },
  login: { label: "로그인", href: hpUrl("/sso/login.jsp") },
  join: { label: "회원가입", href: hpUrl("/page/join/") },
};

const navGroups = [
  {
    label: "해피포인트",
    summary: "포인트, 멤버십, 앱, 카드를 확인합니다.",
    links: [siteLinks.point, siteLinks.membership, siteLinks.app, siteLinks.card, siteLinks.physicalCard],
  },
  {
    label: "혜택",
    summary: "브랜드 적립/사용처와 제휴 혜택을 찾습니다.",
    links: [siteLinks.brandBenefit, siteLinks.brandDay, siteLinks.alliance, siteLinks.allianceCard],
  },
  {
    label: "나눔",
    summary: "해피포인트 기부 내역과 참여 방식을 확인합니다.",
    links: [siteLinks.donation],
  },
  {
    label: "내 해피포인트",
    summary: "로그인 후 내 포인트와 카드를 관리합니다.",
    links: [siteLinks.myPoint, siteLinks.myCard, siteLinks.cardRegister, siteLinks.memberInfo],
  },
  {
    label: "고객지원",
    summary: "문의, FAQ, 공지와 약관으로 이동합니다.",
    links: [siteLinks.store, siteLinks.qna, siteLinks.faq, siteLinks.notice, siteLinks.term],
  },
];

const heroQuickLinks = [siteLinks.answers, siteLinks.point, siteLinks.brandBenefit, siteLinks.store, siteLinks.faq];

const officialPathwayGroups = [
  {
    title: "해피포인트 이해하기",
    description: "서비스 소개부터 앱과 카드까지 기본 구조를 확인합니다.",
    links: [siteLinks.point, siteLinks.membership, siteLinks.app, siteLinks.card, siteLinks.physicalCard],
  },
  {
    title: "혜택 찾기",
    description: "브랜드, 제휴사, 제휴카드 혜택을 실제 페이지에서 탐색합니다.",
    links: [siteLinks.brandBenefit, siteLinks.brandDay, siteLinks.alliance, siteLinks.allianceCard, siteLinks.store],
  },
  {
    title: "내 정보 관리",
    description: "로그인 후 포인트, 카드, 회원정보를 관리하는 영역입니다.",
    links: [siteLinks.login, siteLinks.join, siteLinks.myPoint, siteLinks.myCard, siteLinks.cardRegister, siteLinks.memberInfo],
  },
  {
    title: "고객지원과 정책",
    description: "문의, 공지사항, 약관, 개인정보 처리방침을 모았습니다.",
    links: [siteLinks.qna, siteLinks.faq, siteLinks.notice, siteLinks.term, siteLinks.privacy, siteLinks.financeTerm, siteLinks.locationTerm],
  },
  {
    title: "나눔",
    description: "해피포인트 기부 소개와 전달 내역으로 이동합니다.",
    links: [siteLinks.donation],
  },
];

const storeLinks = {
  apple: "https://apps.apple.com/kr/app/%ED%95%B4%ED%94%BC%ED%8F%AC%EC%9D%B8%ED%8A%B8/id376313183?uo=4",
  google: "https://play.google.com/store/apps/details?id=com.hpapp",
};

const answerHubItems = [
  {
    question: "해피포인트는 무엇인가요?",
    answer:
      "파리바게뜨, 배스킨라빈스, 던킨 등 여러 브랜드에서 포인트를 쌓고 쓰고, 쿠폰과 멤버십 혜택을 함께 확인하는 서비스입니다.",
    steps: ["앱이나 카드로 내 멤버십을 확인합니다.", "사용하려는 브랜드에서 적립·사용 가능 여부를 봅니다.", "결제 전에 바코드나 쿠폰을 보여줍니다."],
    cta: "해피포인트 알아보기",
    href: siteLinks.point.href,
  },
  {
    question: "해피포인트는 어디서 사용할 수 있나요?",
    answer:
      "주요 브랜드와 제휴 매장에서 사용할 수 있습니다. 매장마다 조건이 다를 수 있어 방문 전 사용처와 매장 정보를 확인하는 것이 좋습니다.",
    steps: ["브랜드별 사용처를 확인합니다.", "가까운 매장을 검색합니다.", "결제 전에 포인트 사용 가능 여부를 한 번 더 확인합니다."],
    cta: "사용처 보기",
    href: siteLinks.brandBenefit.href,
  },
  {
    question: "쿠폰과 혜택은 어디서 확인하나요?",
    answer:
      "앱에서 지금 받을 수 있는 쿠폰과 이미 받은 쿠폰을 확인할 수 있습니다. 사용 기간과 조건을 보고 결제나 주문 전에 적용하면 됩니다.",
    steps: ["앱에서 혜택 또는 쿠폰 메뉴를 엽니다.", "사용할 브랜드와 기간을 확인합니다.", "결제나 주문 단계에서 쿠폰을 적용합니다."],
    cta: "앱 혜택 보기",
    href: siteLinks.app.href,
  },
  {
    question: "해피오더와 해피포인트는 어떻게 연결되나요?",
    answer:
      "해피포인트에서 혜택을 확인하고, 주문이 필요할 때 해피오더로 이어질 수 있습니다. 픽업, 배달, 예약 주문에서 포인트와 쿠폰 조건을 함께 확인합니다.",
    steps: ["먼저 쓸 수 있는 혜택을 확인합니다.", "주문할 브랜드와 매장을 선택합니다.", "결제 단계에서 포인트와 쿠폰을 적용합니다."],
    cta: "앱에서 시작하기",
    href: siteLinks.app.href,
  },
  {
    question: "해피오더에서 포인트를 사용할 수 있나요?",
    answer:
      "주문 조건에 따라 포인트를 사용할 수 있습니다. 상품, 매장, 쿠폰 조건에 따라 달라질 수 있으니 결제 화면에서 적용 가능 여부를 확인하세요.",
    steps: ["브랜드와 매장을 선택합니다.", "주문할 상품과 수령 방식을 고릅니다.", "결제 화면에서 포인트 사용 가능 여부를 확인합니다."],
    cta: "주문 경로 보기",
    href: siteLinks.app.href,
  },
  {
    question: "파리바게뜨 케이크 예약은 어디서 하나요?",
    answer:
      "앱에서 파리바게뜨 케이크를 찾고, 받을 매장과 시간을 선택해 예약할 수 있습니다. 주문 전 포인트와 쿠폰 사용 가능 여부도 함께 확인하세요.",
    steps: ["앱에서 파리바게뜨 또는 케이크 메뉴를 엽니다.", "수령 매장과 날짜, 시간을 선택합니다.", "사용 가능한 혜택을 확인하고 주문합니다."],
    cta: "브랜드 혜택 보기",
    href: siteLinks.brandBenefit.href,
  },
  {
    question: "해피포인트 플러스 HPP는 무엇인가요?",
    answer:
      "HPP는 앱 안에서 결제와 혜택을 더 쉽게 관리하기 위한 기능입니다. 제공되는 기능과 혜택은 앱에서 가장 정확하게 확인할 수 있습니다.",
    steps: ["앱에서 HPP 메뉴를 확인합니다.", "가입이나 연결이 가능한지 봅니다.", "충전, 결제, 혜택 조건을 확인하고 사용합니다."],
    cta: "앱 안내 보기",
    href: siteLinks.app.href,
  },
  {
    question: "해피포인트 멤버십 등급은 어떻게 확인하나요?",
    answer:
      "앱에서 현재 등급과 다음 등급까지 필요한 조건을 볼 수 있습니다. 등급별 혜택도 함께 확인하면 어떤 혜택을 받을 수 있는지 더 쉽게 알 수 있습니다.",
    steps: ["앱에서 멤버십 정보를 엽니다.", "현재 등급과 다음 조건을 확인합니다.", "등급별 혜택과 기간을 함께 봅니다."],
    cta: "멤버십 보기",
    href: siteLinks.membership.href,
  },
  {
    question: "문제가 생기면 어디서 확인하나요?",
    answer:
      "포인트, 쿠폰, 카드, 앱 이용 중 막히는 부분이 있다면 FAQ와 공지사항을 먼저 확인해보세요. 해결되지 않으면 Q&A로 문의할 수 있습니다.",
    steps: ["FAQ에서 비슷한 질문을 찾아봅니다.", "공지사항에서 서비스 변경 내용을 확인합니다.", "해결되지 않으면 Q&A로 문의합니다."],
    cta: "고객지원 보기",
    href: siteLinks.faq.href,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${HP_SITE}/#organization`,
      name: "Happy Point",
      url: HP_SITE,
      logo: `${HP_SITE}/favicon.svg`,
      sameAs: [storeLinks.apple, storeLinks.google],
    },
    {
      "@type": "WebSite",
      "@id": `${HP_SITE}/#website`,
      name: "Happy Point",
      url: HP_SITE,
      inLanguage: "ko-KR",
      publisher: {
        "@id": `${HP_SITE}/#organization`,
      },
    },
    {
      "@type": "MobileApplication",
      "@id": `${HP_SITE}/#happy-point-app`,
      name: "해피포인트",
      operatingSystem: "iOS, Android",
      applicationCategory: "LifestyleApplication",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
      },
      downloadUrl: [storeLinks.apple, storeLinks.google],
    },
    {
      "@type": "FAQPage",
      "@id": `${HP_SITE}/#official-answer-hub`,
      inLanguage: "ko-KR",
      dateModified: "2026-06-17",
      mainEntity: answerHubItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    ...answerHubItems.map((item, index) => ({
      "@type": "HowTo",
      "@id": `${HP_SITE}/#answer-howto-${index + 1}`,
      name: item.question,
      description: item.answer,
      inLanguage: "ko-KR",
      mainEntityOfPage: `${HP_SITE}/page/main/index.spc#answers`,
      step: item.steps.map((step, stepIndex) => ({
        "@type": "HowToStep",
        position: stepIndex + 1,
        name: step,
        text: step,
      })),
    })),
  ],
};

const brands = [
  {
    id: "pb",
    name: "PARIS BAGUETTE",
    label: "PB",
    title: ["일상에 달콤함을 더하는", "행복한 순간"],
    body: ["좋은 재료로 정성껏 만든 빵과 케이크로", "당신의 하루에 행복을 전합니다."],
    cta: "브랜드 자세히 보기",
    color: "#203f8f",
    soft: "#e9f0ff",
    object: "bread",
  },
  {
    id: "br",
    name: "BASKIN ROBBINS",
    label: "BR",
    title: ["달콤한 선택이", "즐거운 순간이 되는 곳"],
    body: ["다채로운 플레이버와 아이스크림 케이크로", "당신의 하루에 즐거움을 더합니다."],
    cta: "브랜드 자세히 보기",
    color: "#d72987",
    soft: "#fff0f7",
    object: "icecream",
  },
  {
    id: "dd",
    name: "DUNKIN'",
    label: "DD",
    title: ["커피와 도넛으로", "가볍게 시작하는 하루"],
    body: ["향긋한 커피와 달콤한 도넛으로", "일상의 리듬을 더 즐겁게 만듭니다."],
    cta: "브랜드 자세히 보기",
    color: "#f26a21",
    soft: "#fff1e8",
    object: "donut",
  },
];

const brandKenBurns = {
  pb: {
    scaleFrom: 1.045,
    scaleTo: 1.12,
    xFrom: 10,
    xTo: -28,
    yFrom: 4,
    yTo: -4,
    origin: "72% 52%",
    duration: "1200ms",
  },
  br: {
    scaleFrom: 1.075,
    scaleTo: 1.13,
    xFrom: -34,
    xTo: 34,
    yFrom: -2,
    yTo: 3,
    origin: "62% 50%",
    duration: "860ms",
  },
  dd: {
    scaleFrom: 1.055,
    scaleTo: 1.17,
    xFrom: 18,
    xTo: -18,
    yFrom: 8,
    yTo: -12,
    origin: "62% 58%",
    duration: "920ms",
  },
} as const;

type BrandId = keyof typeof brandKenBurns;

const spcBrandCards = [
  { name: "Paris Baguette", color: "#0b3d91", logo: "/brand-circles/pb.png", shot: "/brand-bg-pb.png" },
  { name: "Baskin Robbins", color: "#e02082", logo: "/brand-circles/br.png", shot: "/brand-bg-br.png" },
  { name: "Dunkin'", color: "#ff671f", logo: "/brand-circles/dd.png", shot: "/brand-bg-dd.png" },
  { name: "상미당 삼립", color: "#1746a2", logo: "/brand-circles/sl.png", shot: "/brand-bg-pb.png" },
  { name: "Paris Croissant", color: "#102c6c", logo: "/brand-circles/pc.png", shot: "/brand-bg-pb.png" },
  { name: "Passion5", color: "#7b4a2d", logo: "/brand-circles/p5.png", shot: "/brand-bg-pb.png" },
  { name: "Bizeun", color: "#8f5d3d", logo: "/brand-circles/bz.png", shot: "/brand-bg-pb.png" },
  { name: "Shany", color: "#f05a28", logo: "/brand-circles/spc.png", shot: "/brand-bg-pb.png" },
  { name: "Bakery Factory", color: "#b77d32", logo: "/brand-circles/spc.png", shot: "/brand-bg-pb.png" },
  { name: "Shake Shack", color: "#4ca63f", logo: "/brand-circles/ss.png", shot: "/brand-bg-dd.png" },
  { name: "Eggslut", color: "#f5bb29", logo: "/brand-circles/spc.png", shot: "/brand-bg-dd.png" },
  { name: "La Grillia", color: "#6b2e1f", logo: "/brand-circles/lgr.png", shot: "/brand-bg-dd.png" },
  { name: "Pig in the Garden", color: "#2f8f65", logo: "/brand-circles/pig.png", shot: "/brand-bg-dd.png" },
  { name: "City Deli", color: "#253c72", logo: "/brand-circles/cd.png", shot: "/brand-bg-dd.png" },
  { name: "Queens Park", color: "#7d6a4a", logo: "/brand-circles/qp.png", shot: "/brand-bg-dd.png" },
  { name: "Vera", color: "#cc4d74", logo: "/brand-circles/vp.png", shot: "/brand-bg-dd.png" },
  { name: "L'Atelier", color: "#43312b", logo: "/brand-circles/latelier.png", shot: "/brand-bg-dd.png" },
  { name: "Glucks Schwein", color: "#b44a35", logo: "/brand-circles/gs.png", shot: "/brand-bg-dd.png" },
  { name: "StrEAT", color: "#ff6b2b", logo: "/brand-circles/str.png", shot: "/brand-bg-dd.png" },
  { name: "D.Queens", color: "#303a5d", logo: "/brand-circles/dq.png", shot: "/brand-bg-dd.png" },
  { name: "Lina's", color: "#b92d35", logo: "/brand-circles/lns.png", shot: "/brand-bg-dd.png" },
  { name: "Hansangcharim", color: "#635b42", logo: "/brand-circles/hscr.png", shot: "/brand-bg-dd.png" },
  { name: "Pascucci", color: "#ba1025", logo: "/brand-circles/pas.png", shot: "/brand-bg-dd.png" },
  { name: "Jamba Juice", color: "#e86e2f", logo: "/brand-circles/jj.png", shot: "/brand-bg-dd.png" },
  { name: "Coffee@Works", color: "#151515", logo: "/brand-circles/cw.png", shot: "/brand-bg-dd.png" },
  { name: "Teatra", color: "#3c765d", logo: "/brand-circles/spc.png", shot: "/brand-bg-dd.png" },
  { name: "Happy Point", color: "#070979", logo: "/brand-circles/hp.png", shot: "/happy-hero-background.png" },
  { name: "The World Vine", color: "#5b2330", logo: "/brand-circles/world-vine.png", shot: "/happy-hero-background.png" },
];

type AppScreenKind = "wallet" | "coupon" | "gift" | "money" | "level";

type AppScene = {
  title: string[];
  body: string[];
  bullets: string[];
  cta: string;
  href: string;
  tone: string;
  screen: AppScreenKind;
  phoneTitle: string;
};

const appScenes: AppScene[] = [
  {
    title: ["바코드는 바로 꺼내고", "혜택은 놓치지 않게"],
    body: ["적립, 사용, 쿠폰 확인을", "결제 직전의 가장 가까운 화면에 둡니다."],
    bullets: ["포인트 바코드 즉시 진입", "오늘 쓸 수 있는 쿠폰 우선 노출", "주요 브랜드 바로가기"],
    cta: "앱 홈 살펴보기",
    href: siteLinks.app.href,
    tone: "blue",
    screen: "wallet",
    phoneTitle: "월렛",
  },
  {
    title: ["내 쿠폰이 어디에 쓰이는지", "한눈에 보이도록"],
    body: ["브랜드별 쿠폰을 모아 보여주고", "사용 가능 매장과 조건을 짧게 확인합니다."],
    bullets: ["브랜드별 쿠폰 필터", "사용 임박 혜택 강조", "매장 사용 조건 안내"],
    cta: "쿠폰 기능 보기",
    href: siteLinks.alliance.href,
    tone: "orange",
    screen: "coupon",
    phoneTitle: "혜택",
  },
  {
    title: ["선물은 더 가볍게", "마음은 더 분명하게"],
    body: ["해피콘과 브랜드 상품권을", "상황에 맞춰 빠르게 고르고 보낼 수 있습니다."],
    bullets: ["상황별 선물 추천", "받는 사람 중심 메시지", "구매 후 사용 상태 확인"],
    cta: "선물하기 보기",
    href: siteLinks.app.href,
    tone: "pink",
    screen: "gift",
    phoneTitle: "선물하기",
  },
  {
    title: ["머니와 카드를", "한곳에서 관리하도록"],
    body: ["해피머니와 결제 수단을", "앱 안에서 이어지는 흐름으로 정리합니다."],
    bullets: ["머니 잔액과 카드 확인", "충전과 사용 내역 진입", "포인트 전환 연결"],
    cta: "머니·카드 보기",
    href: siteLinks.app.href,
    tone: "mint",
    screen: "money",
    phoneTitle: "월렛",
  },
  {
    title: ["내 등급과 다음 혜택이", "선명하게 보이도록"],
    body: ["FRIEND에서 ROYAL까지, 성장하는", "멤버십을 쉽게 이해하게 합니다."],
    bullets: ["현재 등급과 다음 조건", "등급별 핵심 혜택 비교", "다가오는 혜택 알림"],
    cta: "멤버십 보기",
    href: siteLinks.membership.href,
    tone: "navy",
    screen: "level",
    phoneTitle: "멤버십",
  },
];

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - clamp(value), 3);
}

function easeInOut(value: number) {
  const t = clamp(value);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function pagedFlow(value: number, steps: number) {
  const max = steps - 1;
  const scaled = clamp(value) * max;
  const index = Math.min(max, Math.floor(scaled));
  const local = scaled - index;

  if (index === max) return max;
  if (local < 0.24) return index;
  if (local > 0.76) return index + 1;

  return index + easeInOut((local - 0.24) / 0.52);
}

function useSectionProgress(heightFactor = 1) {
  const ref = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const section = ref.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight / heightFactor);
      setProgress(clamp(-rect.top / scrollable));
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [heightFactor]);

  return { ref, progress };
}

function useHeroHandoffSnap(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let timer = 0;
    let snapping = false;
    let lastScrollY = window.scrollY;
    let lastUserInputAt = 0;

    const markUserInput = () => {
      lastUserInputAt = Date.now();
    };

    const snap = () => {
      const hero = ref.current;
      const brandsSection = document.getElementById("brands");
      if (!hero || !brandsSection || snapping || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (Date.now() - lastUserInputAt > 700) return;

      const start = window.scrollY + hero.getBoundingClientRect().top;
      const stickyRelease = start + hero.offsetHeight - window.innerHeight;
      const brandStart = brandsSection.offsetTop;
      const scrollY = window.scrollY;
      const buffer = window.innerHeight * 0.16;

      if (scrollY < stickyRelease - buffer || scrollY > brandStart + buffer) return;

      const midpoint = stickyRelease + (brandStart - stickyRelease) * 0.48;
      const targetY = scrollY < midpoint ? stickyRelease : brandStart;
      if (Math.abs(targetY - scrollY) < 18) return;

      snapping = true;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      window.setTimeout(() => {
        snapping = false;
      }, 560);
    };

    const onScroll = () => {
      const hero = ref.current;
      const brandsSection = document.getElementById("brands");
      if (!hero || !brandsSection || snapping) return;

      const scrollY = window.scrollY;
      const movingDown = scrollY > lastScrollY;
      lastScrollY = scrollY;
      if (!movingDown) return;
      if (Date.now() - lastUserInputAt > 700) return;

      const start = window.scrollY + hero.getBoundingClientRect().top;
      const stickyRelease = start + hero.offsetHeight - window.innerHeight;
      const brandStart = brandsSection.offsetTop;
      const buffer = window.innerHeight * 0.16;

      if (scrollY < stickyRelease - buffer || scrollY > brandStart + buffer) return;

      window.clearTimeout(timer);
      timer = window.setTimeout(snap, 130);
    };

    window.addEventListener("wheel", markUserInput, { passive: true });
    window.addEventListener("touchmove", markUserInput, { passive: true });
    window.addEventListener("keydown", markUserInput);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", markUserInput);
      window.removeEventListener("touchmove", markUserInput);
      window.removeEventListener("keydown", markUserInput);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref]);
}

function useStickySceneSnap(ref: RefObject<HTMLElement | null>, sceneCount: number) {
  useEffect(() => {
    let timer = 0;
    let snapping = false;
    let lastUserInputAt = 0;

    const markUserInput = () => {
      lastUserInputAt = Date.now();
    };

    const snap = () => {
      const section = ref.current;
      if (!section || snapping || sceneCount < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (Date.now() - lastUserInputAt > 700) return;

      const start = window.scrollY + section.getBoundingClientRect().top;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const current = clamp((window.scrollY - start) / scrollable);
      if (current <= 0.02 || current >= 0.985) return;

      const sceneIndex = Math.round(current * (sceneCount - 1));
      const targetY = start + (sceneIndex / (sceneCount - 1)) * scrollable;
      if (Math.abs(targetY - window.scrollY) < 18) return;

      snapping = true;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      window.setTimeout(() => {
        snapping = false;
      }, 560);
    };

    const onScroll = () => {
      const section = ref.current;
      if (!section || snapping) return;
      if (Date.now() - lastUserInputAt > 700) return;

      const rect = section.getBoundingClientRect();
      const inside = rect.top < window.innerHeight * 0.52 && rect.bottom > window.innerHeight * 0.58;
      if (!inside) return;

      window.clearTimeout(timer);
      timer = window.setTimeout(snap, 140);
    };

    window.addEventListener("wheel", markUserInput, { passive: true });
    window.addEventListener("touchmove", markUserInput, { passive: true });
    window.addEventListener("keydown", markUserInput);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", markUserInput);
      window.removeEventListener("touchmove", markUserInput);
      window.removeEventListener("keydown", markUserInput);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref, sceneCount]);
}

function useAppSceneSnap(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let timer = 0;
    let snapping = false;

    const snap = () => {
      const section = ref.current;
      if (!section || snapping || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const start = window.scrollY + section.getBoundingClientRect().top;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const current = clamp((window.scrollY - start) / scrollable);
      if (current <= 0.1 || current >= 0.985) return;

      const storyProgress = clamp((current - 0.12) / 0.84);
      const sceneIndex = Math.round(storyProgress * (appScenes.length - 1));
      const targetProgress = 0.12 + (sceneIndex / (appScenes.length - 1)) * 0.84;
      const targetY = start + targetProgress * scrollable;

      if (Math.abs(targetY - window.scrollY) < 18) return;

      snapping = true;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      window.setTimeout(() => {
        snapping = false;
      }, 520);
    };

    const onScroll = () => {
      const section = ref.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inside = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inside) return;

      window.clearTimeout(timer);
      timer = window.setTimeout(snap, 150);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref]);
}

function useHeaderState() {
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let previous = window.scrollY;
    const update = () => {
      const current = window.scrollY;
      setCompact(current > 80);
      setHidden(current > previous && current > 170);
      previous = current;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return { hidden, compact };
}

function LineBreakText({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </>
  );
}

function linkTargetProps(href: string) {
  return href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" };
}

function Header() {
  const { hidden, compact } = useHeaderState();
  const [openNav, setOpenNav] = useState<string | null>(null);
  const navCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearNavCloseTimer = () => {
    if (navCloseTimer.current) {
      clearTimeout(navCloseTimer.current);
      navCloseTimer.current = null;
    }
  };

  const openNavGroup = (label: string) => {
    clearNavCloseTimer();
    setOpenNav(label);
  };

  const scheduleNavClose = () => {
    clearNavCloseTimer();
    navCloseTimer.current = setTimeout(() => setOpenNav(null), 320);
  };

  useEffect(() => clearNavCloseTimer, []);

  return (
    <header className={`site-header ${hidden ? "is-hidden" : ""} ${compact ? "is-compact" : ""}`}>
      <a className="brand-mark" href="#top" aria-label="Happy Point home">
        <img src="/happy-point-logotype.svg" alt="" aria-hidden="true" width={185} height={30} />
      </a>
      <nav aria-label="Primary navigation">
        {navGroups.map((group) => (
          <div
            className={`nav-group ${openNav === group.label ? "is-open" : ""}`}
            key={group.label}
            onBlur={(event) => {
              const nextTarget = event.relatedTarget;
              if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                scheduleNavClose();
              }
            }}
            onFocus={() => openNavGroup(group.label)}
            onPointerEnter={() => openNavGroup(group.label)}
            onPointerLeave={scheduleNavClose}
          >
            <button aria-expanded={openNav === group.label} type="button">
              {group.label}
            </button>
            <div className="nav-dropdown">
              <p>{group.summary}</p>
              {group.links.map((item) => (
                <a key={item.href} href={item.href} {...linkTargetProps(item.href)}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <div className="header-actions">
        <a className="header-login" href={siteLinks.login.href} target="_blank" rel="noreferrer">
          로그인
        </a>
        <a href="#download">앱 다운로드</a>
      </div>
    </header>
  );
}

function SPCBrandCard({
  brand,
  index,
  row,
  progress,
}: {
  brand: (typeof spcBrandCards)[number];
  index: number;
  row: number;
  progress: number;
}) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const hasShot = Boolean("shot" in brand && brand.shot);
  const shot = hasShot && "shot" in brand ? brand.shot : brand.logo;
  const drift = Math.sin(progress * Math.PI * (1.35 + (index % 5) * 0.12) + index * 0.74) * (10 + row * 8);
  const lift = Math.cos(progress * Math.PI * (1.1 + (index % 4) * 0.09) + index * 0.52) * 7;

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  return (
    <a
      className="spc-brand-card"
      href={siteLinks.brandBenefit.href}
      target="_blank"
      rel="noreferrer"
      style={
        {
          "--card-color": brand.color,
          "--card-rotate": `${((index * 7 + row * 5) % 13) - 6}deg`,
          "--card-drift-x": `${drift}px`,
          "--card-lift-y": `${lift}px`,
          "--float-duration": `${6.2 + (index % 6) * 0.65 + row * 0.45}s`,
          "--float-delay": `${-(index * 0.38 + row * 0.72)}s`,
          "--hover-x": `${pointer.x * 11}px`,
          "--hover-y": `${pointer.y * 9}px`,
          "--hover-rx": `${pointer.y * -4.8}deg`,
          "--hover-ry": `${pointer.x * 5.2}deg`,
        } as CSSProperties
      }
      onPointerMove={onPointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
    >
      <div className="spc-card-float">
        <div className="spc-card-content">
          <div className={`spc-brand-media ${hasShot ? "has-shot" : "has-logo-only"}`}>
            <img className="spc-brand-shot" src={shot} alt="" loading="lazy" />
            <img className="spc-brand-circle-logo" src={brand.logo} alt={`${brand.name} logo`} loading="lazy" />
          </div>
          <strong>{brand.name}</strong>
        </div>
      </div>
    </a>
  );
}

function StoreButtons() {
  return (
    <div className="download-group" aria-label="앱 다운로드">
      <p>앱 다운로드</p>
      <div className="download-row">
        <a className="store-button" href={storeLinks.apple} target="_blank" rel="noreferrer" aria-label="App Store에서 다운로드">
          <img src="/apple-mark-white-trim.png" alt="" width={22} height={22} />
          <span>App Store</span>
        </a>
        <a className="store-button" href={storeLinks.google} target="_blank" rel="noreferrer" aria-label="Google Play에서 다운로드">
          <img src="/google-play-mark-trim.png" alt="" width={22} height={22} />
          <span>Google Play</span>
        </a>
        <a className="play-link" href="#app" aria-label="해피포인트 앱 알아보기">
          <span aria-hidden="true" />
          <b>해피포인트 앱 알아보기</b>
        </a>
      </div>
    </div>
  );
}

function Hero() {
  const { ref } = useSectionProgress();
  useHeroHandoffSnap(ref);

  return (
    <section id="top" ref={ref} className="hero">
      <div className="hero-pin">
        <div className="hero-shade" />
        <div className="hero-copy kr-keep-all">
          <h1>
            <LineBreakText lines={["일상의 작은 행복을", "하나로 연결하다"]} />
          </h1>
          <p>
            <LineBreakText
              lines={["적립부터 선물까지,", "상미당 Holdings 브랜드 경험을", "해피포인트 앱으로 만나보세요."]}
            />
          </p>
          <StoreButtons />
          <div className="hero-quick-links" aria-label="공식 페이지 바로가기">
            {heroQuickLinks.map((item) => (
              <a key={item.href} href={item.href} {...linkTargetProps(item.href)}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandJourney() {
  const { ref, progress } = useSectionProgress();
  useStickySceneSnap(ref, brands.length);
  const sceneFloat = pagedFlow(progress, brands.length);
  const scene = Math.min(brands.length - 1, Math.round(sceneFloat));
  const active = brands[scene];

  return (
    <section
      id="brands"
      ref={ref}
      className={`brand-journey brand-${active.id}`}
      style={{ "--brand-color": active.color, "--brand-soft": active.soft } as CSSProperties}
    >
      <div className="sticky-stage brand-stage">
        <div className="brand-bg-stack" aria-hidden="true">
          {brands.map((brand, index) => {
            const distance = Math.abs(sceneFloat - index);
            const opacity = easeOutCubic(clamp(1 - distance));
            const sectionProgress = progress * (brands.length - 1);
            const kenProgress = easeInOut(clamp((sectionProgress - index + 0.62) / 1.24));
            const motion = brandKenBurns[brand.id as BrandId];
            const kenScale = motion.scaleFrom + (motion.scaleTo - motion.scaleFrom) * kenProgress + opacity * 0.012;
            const kenX = motion.xFrom + (motion.xTo - motion.xFrom) * kenProgress;
            const kenY = motion.yFrom + (motion.yTo - motion.yFrom) * kenProgress;

            return (
              <div
                key={brand.id}
                className={`brand-bg-layer brand-bg-${brand.id}`}
                style={
                  {
                    "--bg-opacity": opacity,
                    "--ken-scale": kenScale,
                    "--ken-x": `${kenX}px`,
                    "--ken-y": `${kenY - opacity * 3}px`,
                    "--ken-origin": motion.origin,
                    "--ken-duration": motion.duration,
                  } as CSSProperties
                }
              />
            );
          })}
        </div>
        <div className="brand-copy-stack kr-keep-all">
          {brands.map((brand, index) => {
            const distance = Math.abs(sceneFloat - index);
            const opacity = easeOutCubic(clamp(1 - distance * 1.18));

            return (
              <div
                key={brand.id}
                className="brand-copy"
                style={
                  {
                    "--copy-opacity": opacity,
                    "--copy-y": `${(index - sceneFloat) * 46}px`,
                  } as CSSProperties
                }
              >
                <p>{brand.name}</p>
                <h2>
                  <LineBreakText lines={brand.title} />
                </h2>
                <span>
                  <LineBreakText lines={brand.body} />
                </span>
                <a href={siteLinks.brandBenefit.href} target="_blank" rel="noreferrer">
                  {brand.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SPCBrandUniverse() {
  const { ref, progress } = useSectionProgress();
  const trackOneRef = useRef<HTMLDivElement | null>(null);
  const trackTwoRef = useRef<HTMLDivElement | null>(null);
  const [trackSize, setTrackSize] = useState({ one: 0, two: 0, viewport: 1280 });
  const [introClock, setIntroClock] = useState(0);
  const firstRow = spcBrandCards.slice(0, 14);
  const secondRow = spcBrandCards.slice(14);
  const introSettle = easeInOut(clamp((progress - 0.2) / 0.2));
  const lineOneReveal = Math.max(easeOutCubic(clamp((progress + 0.005) / 0.075)), easeOutCubic(clamp(introClock / 0.22)));
  const lineTwoReveal = Math.max(easeOutCubic(clamp((progress - 0.04) / 0.085)), easeOutCubic(clamp((introClock - 0.16) / 0.24)));
  const lineThreeReveal = Math.max(easeOutCubic(clamp((progress - 0.095) / 0.095)), easeOutCubic(clamp((introClock - 0.34) / 0.28)));
  const lineFourReveal = Math.max(easeOutCubic(clamp((progress - 0.155) / 0.095)), easeOutCubic(clamp((introClock - 0.58) / 0.26)));
  const cardReveal = easeOutCubic(clamp((progress - 0.34) / 0.16));
  const cardOpacity = cardReveal <= 0.01 ? 0 : 0.88 + cardReveal * 0.12;
  const cardFlow = easeInOut(clamp((progress - 0.34) / 0.52));
  const copyFade = easeInOut(clamp((progress - 0.7) / 0.2));
  const bridgeProgress = easeInOut(clamp((progress - 0.78) / 0.2));
  const bridgeWord = easeInOut(clamp((progress - 0.78) / 0.14));
  const bridgeSeed = easeOutCubic(clamp((progress - 0.9) / 0.08));
  const titleScale = 1.58 - introSettle * 0.58;
  const titleX = 15 - introSettle * 15 - cardFlow * 12;
  const titleY = -56 + introSettle * 56 - cardFlow * 8 - bridgeProgress * 76;
  const trackOneStart = trackSize.viewport * 0.62;
  const trackTwoStart = trackSize.viewport * 0.82;
  const trackOneEnd = Math.min(-trackSize.viewport * 0.24, trackSize.viewport * 0.62 - trackSize.one);
  const trackTwoEnd = Math.min(-trackSize.viewport * 0.28, trackSize.viewport * 0.58 - trackSize.two);
  const trackExit = bridgeProgress * trackSize.viewport * 0.24;
  const trackOneX = trackOneStart + (trackOneEnd - trackOneStart) * cardFlow - trackExit;
  const trackTwoX = trackTwoStart + (trackTwoEnd - trackTwoStart) * cardFlow - trackExit * 1.2;

  useEffect(() => {
    const measure = () => {
      setTrackSize({
        one: trackOneRef.current?.scrollWidth ?? 0,
        two: trackTwoRef.current?.scrollWidth ?? 0,
        viewport: window.innerWidth,
      });
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let start = 0;
    let started = false;

    const tick = (timestamp: number) => {
      if (!start) start = timestamp;
      const next = clamp((timestamp - start) / 1800);
      setIntroClock(next);

      if (next < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    const begin = () => {
      if (started) return;
      started = true;
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) begin();
      },
      { threshold: 0.12 },
    );

    observer.observe(node);

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.88 && rect.bottom > window.innerHeight * 0.12) {
      begin();
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref]);

  return (
    <section id="brand-universe" ref={ref} className="brand-universe">
      <div
        className="universe-sticky"
        style={
          {
            "--track-one": `${trackOneX}px`,
            "--track-two": `${trackTwoX}px`,
            "--universe-card-opacity": cardOpacity * (1 - bridgeProgress),
            "--universe-copy-opacity": 1 - copyFade * 0.92,
            "--universe-copy-scale": titleScale,
            "--universe-copy-x": `${titleX}px`,
            "--universe-copy-y": `${titleY}px`,
            "--universe-line-1": `${lineOneReveal * 100}%`,
            "--universe-line-2": `${lineTwoReveal * 100}%`,
            "--universe-line-3": `${lineThreeReveal * 100}%`,
            "--universe-line-4": `${lineFourReveal * 100}%`,
            "--universe-kicker-opacity": introSettle,
            "--universe-kicker-y": `${(1 - introSettle) * -8}px`,
            "--universe-bridge": bridgeProgress,
            "--universe-bridge-word": bridgeWord,
            "--universe-bridge-seed": bridgeSeed,
            "--universe-bridge-y": `${(1 - bridgeProgress) * 100}%`,
            "--universe-bridge-word-opacity": bridgeWord * (1 - bridgeSeed),
            "--universe-bridge-word-y": `${bridgeWord * -42}vh`,
            "--universe-bridge-word-scale": 1 - bridgeWord * 0.34,
            "--universe-bridge-seed-scale": 0.72 + bridgeSeed * 0.42,
          } as CSSProperties
        }
      >
        <div className="universe-copy kr-keep-all">
          <p className="universe-kicker">
            <span className="sangmidang-logo-wrap">
              <img className="sangmidang-logo" src="/sangmidang-box-logo.svg" alt="상미당 HOLDINGS" />
            </span>
            <span className="universe-kicker-text">Brand Universe</span>
          </p>
          <h2 className="universe-title" aria-label="상미당 HOLDINGS의 모든 브랜드가 해피포인트 안에서 흐릅니다.">
            <span className="universe-line">
              <span className="universe-accent">상미당 HOLDINGS</span><span className="universe-plain">의</span>
            </span>
            <span className="universe-line">모든 브랜드가</span>
            <span className="universe-line">
              <span className="universe-accent">해피포인트</span><span className="universe-plain"> 안에서</span>
            </span>
            <span className="universe-line">흐릅니다.</span>
          </h2>
        </div>
        <div className="universe-marquee" aria-label="상미당 Holdings 브랜드 카드 목록">
          <div ref={trackOneRef} className="brand-card-track track-one">
            {firstRow.map((brand, index) => (
              <SPCBrandCard key={brand.name} brand={brand} index={index} row={0} progress={progress} />
            ))}
          </div>
          <div ref={trackTwoRef} className="brand-card-track track-two">
            {secondRow.map((brand, index) => (
              <SPCBrandCard key={brand.name} brand={brand} index={index + firstRow.length} row={1} progress={progress} />
            ))}
          </div>
        </div>
        <div className="universe-to-app" aria-hidden="true">
          <span className="universe-to-app-word">해피포인트</span>
          <span className="universe-to-app-seed" />
        </div>
      </div>
    </section>
  );
}

function AppPhone({ sceneFloat, introProgress }: { sceneFloat: number; introProgress: number }) {
  const lineProgress = easeOutCubic(clamp((introProgress - 0.08) / 0.32));
  const openProgress = easeInOut(clamp((introProgress - 0.34) / 0.66));
  const contentProgress = easeOutCubic(clamp((introProgress - 0.62) / 0.38));
  const dotScaleY = 0.0048;
  const dotScaleX = dotScaleY / 0.48;
  const lineScaleX = 0.28;
  const lineScaleY = 0.0048;
  const flatScaleX = dotScaleX + lineProgress * (lineScaleX - dotScaleX);
  const flatScaleY = dotScaleY + lineProgress * (lineScaleY - dotScaleY);
  const phoneScaleX = flatScaleX + openProgress * (1 - flatScaleX);
  const phoneScaleY = flatScaleY + openProgress * (1 - flatScaleY);

  return (
    <div
      className="phone-mask"
      style={
        {
          "--phone-intro": introProgress,
          "--phone-line": lineProgress,
          "--phone-open": openProgress,
          "--phone-content-opacity": contentProgress,
          "--phone-shell-opacity": 1 - contentProgress,
          "--phone-radius": `${999 - openProgress * 953}px`,
          "--phone-y": `${(1 - openProgress) * 5}vh`,
          "--phone-scale-x": phoneScaleX,
          "--phone-scale-y": phoneScaleY,
          "--phone-rotate-x": `${(1 - openProgress) * 8}deg`,
          "--phone-shadow-y": `${openProgress * 28}px`,
          "--phone-shadow-blur": `${openProgress * 68}px`,
          "--phone-outline": `${openProgress}px`,
          "--phone-flow-y": `${sceneFloat * -100}%`,
        } as CSSProperties
      }
      aria-label="해피포인트 앱 화면 목업"
    >
      <div className="phone-screen-track">
        {appScenes.map((scene) => (
          <div className={`phone-screen tone-${scene.tone}`} key={scene.cta}>
            <PhoneScreenContent scene={scene} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PhoneScreenContent({ scene }: { scene: AppScene }) {
  return (
    <div className="wire-screen">
      <div className="wire-status">
        <span>9:41</span>
        <span>5G 100</span>
      </div>
      <div className="wire-nav">
        <strong>{scene.phoneTitle}</strong>
        <div aria-hidden="true">
          <span />
          <span />
        </div>
      </div>
      {scene.screen === "wallet" && <WalletScreen />}
      {scene.screen === "coupon" && <CouponScreen />}
      {scene.screen === "gift" && <GiftScreen />}
      {scene.screen === "money" && <MoneyScreen />}
      {scene.screen === "level" && <LevelScreen />}
      <PhoneBottomNav active={scene.screen === "gift" ? "선물하기" : scene.screen === "coupon" ? "혜택" : scene.screen === "level" ? "전체" : "월렛"} />
    </div>
  );
}

function WalletScreen() {
  return (
    <>
      <div className="wallet-membership">
        <div>
          <strong>Family</strong>
          <span>등급</span>
        </div>
        <em>p 99,999</em>
      </div>
      <div className="wire-barcode-large" />
      <p className="wire-helper">포인트 적립, 사용시 바코드를 보여주세요</p>
      <div className="wire-icon-row">
        {["멤버십 혜택", "등급 안내", "포인트 쌓기", "포인트 전환"].map((item) => (
          <div key={item}>
            <span />
            <p>{item}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function CouponScreen() {
  return (
    <>
      <div className="wire-section-title">
        <p>Coupon</p>
        <strong>오늘 쓸 수 있는 혜택</strong>
      </div>
      <div className="coupon-stack">
        {[
          ["PB", "케이크 3,000원 혜택", "오늘까지"],
          ["BR", "쿼터 사이즈업", "D-3"],
          ["DD", "커피 세트 혜택", "D-7"],
        ].map(([brand, benefit, date]) => (
          <div className="coupon-card" key={brand}>
            <span>{brand}</span>
            <div>
              <p>{benefit}</p>
            </div>
            <em>{date}</em>
          </div>
        ))}
      </div>
    </>
  );
}

function GiftScreen() {
  return (
    <>
      <div className="gift-hero">
        <p>상황별 선물 추천</p>
        <strong>마음을 전하는 선물</strong>
      </div>
      <div className="gift-grid">
        {["생일", "감사", "응원", "축하"].map((item) => (
          <div key={item}>
            <span />
            <p>{item}</p>
          </div>
        ))}
      </div>
      <div className="gift-message">
        <span>받는 사람</span>
        <strong>메시지와 함께 보내기</strong>
        <p>구매 후 사용 상태까지 확인</p>
      </div>
    </>
  );
}

function MoneyScreen() {
  return (
    <>
      <div className="money-card">
        <p>Happy Money</p>
        <strong>38,500원</strong>
        <span>충전 · 사용 · 전환</span>
      </div>
      <div className="money-list">
        {["머니 잔액 확인", "등록 카드 관리", "포인트 전환"].map((item) => (
          <div key={item}>
            <span />
            <p>{item}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function LevelScreen() {
  return (
    <>
      <div className="level-card">
        <p>Membership</p>
        <strong>ROYAL까지 2,400P</strong>
        <div>
          <span style={{ width: "64%" }} />
        </div>
      </div>
      <div className="tier-row">
        {["FRIEND", "FAMILY", "ROYAL"].map((tier, index) => (
          <span className={index === 1 ? "active" : ""} key={tier}>
            {tier}
          </span>
        ))}
      </div>
      <div className="money-list">
        {["현재 등급과 다음 조건", "등급별 핵심 혜택 비교", "다가오는 혜택 알림"].map((item) => (
          <div key={item}>
            <span />
            <p>{item}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function PhoneBottomNav({ active }: { active: string }) {
  return (
    <div className="wire-bottom-nav">
      {["홈", "혜택", "월렛", "선물하기", "전체"].map((item) => (
        <span className={item === active ? "active" : ""} key={item}>
          <i />
          {item}
        </span>
      ))}
    </div>
  );
}

function AppExperience() {
  const { ref, progress } = useSectionProgress();
  useAppSceneSnap(ref);

  const introProgress = easeOutCubic(progress / 0.12);
  const appStoryProgress = clamp((progress - 0.12) / 0.84);
  const sceneFloat = pagedFlow(appStoryProgress, appScenes.length);

  return (
    <section id="app" ref={ref} className="app-experience">
      <div
        className="app-sticky"
        style={
          {
            "--app-flow-y": `${sceneFloat * -100}%`,
          } as CSSProperties
        }
      >
        <div className="app-side app-title kr-keep-all app-flow-window">
          <div className="app-flow-track">
            {appScenes.map((scene) => (
              <div className="app-flow-panel" key={scene.cta}>
                <h2>
                  <LineBreakText lines={scene.title} />
                </h2>
              </div>
            ))}
          </div>
        </div>
        <AppPhone sceneFloat={sceneFloat} introProgress={introProgress} />
        <div className="app-side app-detail kr-keep-all app-flow-window">
          <div className="app-flow-track">
            {appScenes.map((scene) => (
              <div className="app-flow-panel" key={scene.cta}>
                <p>
                  <LineBreakText lines={scene.body} />
                </p>
                <ul>
                  {scene.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a href={scene.href} target="_blank" rel="noreferrer">
                  {scene.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Membership() {
  return (
    <section id="membership" className="membership kr-keep-all">
      <div>
        <p>Membership</p>
        <h2>
          <LineBreakText lines={["FRIEND에서 ROYAL까지, 성장하는", "멤버십을 쉽게 이해하게 합니다."]} />
        </h2>
      </div>
      <div className="tier-grid">
        {["FRIEND", "FAMILY", "VIP", "ROYAL"].map((tier, index) => (
          <a key={tier} href={siteLinks.membership.href} target="_blank" rel="noreferrer">
            <span>0{index + 1}</span>
            <h3>{tier}</h3>
            <p>{index === 0 ? "시작하는 혜택" : index === 1 ? "자주 찾는 혜택" : index === 2 ? "더 큰 적립" : "가장 가까운 우대"}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function DownloadCta() {
  return (
    <section id="download" className="download-cta kr-keep-all">
      <div>
        <p>Happy Point App</p>
        <h2>
          <LineBreakText lines={["브랜드를 스쳐 지나간 뒤,", "앱에서 한 번 더 이어집니다."]} />
        </h2>
        <StoreButtons />
        <div className="download-quick-links">
          {[siteLinks.app, siteLinks.card, siteLinks.cardRegister].map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function OfficialAnswerHub() {
  return (
    <section id="answers" className="answer-hub kr-keep-all" aria-labelledby="answer-hub-title">
      <div className="answer-hub-head">
        <p>Quick Guide</p>
        <h2 id="answer-hub-title">
          <LineBreakText lines={["필요한 순간,", "바로 확인하세요."]} />
        </h2>
        <span>
          포인트는 어디서 쓰는지, 쿠폰은 어디에 있는지, 주문과 멤버십은 어떻게 이어지는지 짧게 모았습니다.
        </span>
      </div>
      <div className="answer-list">
        {answerHubItems.map((item, index) => (
          <details key={item.question} className="answer-item">
            <summary>
              <span>Q{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.question}</h3>
            </summary>
            <p>{item.answer}</p>
            <ol>
              {item.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <footer>
              <small>마지막 업데이트 2026.06.17 · 공식 출처 Happy Point</small>
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.cta}
              </a>
            </footer>
          </details>
        ))}
      </div>
    </section>
  );
}

function OfficialPathways() {
  return (
    <section className="official-pathways kr-keep-all" aria-label="공식 사이트 페이지 바로가기">
      <div className="pathway-header">
        <p>Official Site Map</p>
        <h2>
          <LineBreakText lines={["랜딩에서 끝나지 않고,", "필요한 페이지로 바로 이어집니다."]} />
        </h2>
      </div>
      <div className="pathway-grid">
        {officialPathwayGroups.map((group) => (
          <article key={group.title}>
            <div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <nav aria-label={`${group.title} 바로가기`}>
              {group.links.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              ))}
            </nav>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <strong>Happy Point</strong>
      <nav>
        {[siteLinks.store, siteLinks.qna, siteLinks.faq, siteLinks.notice, siteLinks.privacy, siteLinks.login].map((item) => (
          <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <Hero />
      <BrandJourney />
      <SPCBrandUniverse />
      <AppExperience />
      <Membership />
      <DownloadCta />
      <OfficialPathways />
      <OfficialAnswerHub />
      <Footer />
    </main>
  );
}
