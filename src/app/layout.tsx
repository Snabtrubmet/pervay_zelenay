import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { twMerge } from "tailwind-merge";
import SocialTelegram from "@/assets/social-telegram.svg";
import SocialWapp from "@/assets/social-Wapp.svg";
import Logo from "@/assets/logosaas.png";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import YandexMetrika from '../components/YandexMetrika'
import CircleText from "../components/CircleText";

const dmSans = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Первая зеленая - Утилизация и обезвреживание отходов",
    template: "%s | Первая зеленая"
  },
  description: "Утилизация и обезвреживание медицинских, биологических, промышленных отходов. Лицензированная деятельность. Московская область.",
  keywords: ["утилизация отходов", "обезвреживание отходов", "медицинские отходы", "промышленные отходы", "Московская область", "Раменское"],
  metadataBase: new URL('https://pz77.ru'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Добавьте когда получите от поисковых систем
    // google: 'ваш-google-verification-code',
       yandex: 'f85cfa84423bbf82',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#5bbad5'
      }
    ],
  },
  manifest: '/site.webmanifest', // Создайте файл manifest
  openGraph: {
    title: "Первая зеленая - Утилизация и обезвреживание отходов",
    description: "Утилизация и обезвреживание медицинских, биологических, промышленных отходов в Московской области",
    url: 'https://pz77.ru',
    siteName: "Первая зеленая",
    locale: 'ru_RU',
    type: 'website',
    images: [
      {
        url: '/images/gardG.png',
        width: 1200,
        height: 630,
        alt: "Первая зеленая — профессиональная утилизация отходов",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Первая зеленая",
    description: "Утилизация и обезвреживание медицинских, биологических, промышленных отходов",
    images: ["/images/gardG.png"],
    creator: "@company_GM", // Добавьте если есть Twitter аккаунт
  },
  authors: [{ name: "Первая зеленая" }],
  creator: "Первая зеленая",
  publisher: "Первая зеленая",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: 'Утилизация отходов',
};

// Структурированные данные (JSON-LD) для организации
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Первая зеленая',
  description: 'Утилизация и обезвреживание медицинских, биологических, промышленных отходов',
  url: 'https://pz77.ru',
  logo: 'https://pz77.ru/images/gardG.png',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Дорожный проезд, стр.2А/1, офис 8',
    addressLocality: 'Раменское',
    addressRegion: 'Московская область',
    postalCode: '140108',
    addressCountry: 'RU'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+7-963-945-40-36',
    contactType: 'customer service',
    email: '1zelenay@inbox.ru',
    areaServed: 'RU',
    availableLanguage: 'Russian'
  },
  sameAs: [
    'https://t.me/company_GM',
    'https://www.rusprofile.ru/id/1255000087176'
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="relative">
      <head>
         <link rel="manifest" href="/site.webmanifest" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-status-bar-style" content="default" />
          <meta name="apple-mobile-web-app-title" content="Первая зеленая" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          
          {/* Для Windows */}
          <meta name="msapplication-TileColor" content="#6B8E23" />
          <meta name="msapplication-config" content="/browserconfig.xml" />
        {/* Структурированные данные */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        
        {/* Предзагрузка критических ресурсов */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* Дополнительные meta-теги */}
        <meta name="theme-color" content="#6B8E23" />
        <meta name="msapplication-TileColor" content="#6B8E23" />
      </head>
      
      <body className={twMerge(dmSans.className, "antialiased bg-[#EAEEFE]")}>
        {/* Добавьте aria-label для навигации */}
        <header className="sticky top-0 backdrop-blur-sm z-20" role="banner">
          <div className="py-5">
            <div className="container px-2">
              <div className="flex items-center justify-between">
                <Link 
                  href="https://www.rusprofile.ru/id/1255000087176" 
                  target="_blank"
                  aria-label="Проверка компании на РусПрофиль"
                >
                  <CircleText />
                </Link>
                <Navbar />
                <nav 
                  className="hidden md:flex gap-4 text-[#cd5700] font-bold items-center text-xl"
                  aria-label="Основная навигация"
                >
                  <Link href="/" aria-label="О компании Первая зеленая">О нас</Link>
                  <Link href="/contacts" aria-label="Контакты компании">Контакты</Link>
                  <Link href="/services" aria-label="Услуги утилизации">Услуги</Link>
                  <Link href="/telefon" aria-label="Заказать обратный звонок">Заказать звонок</Link>
                  <Link href="/testimonials" aria-label="Отзывы клиентов">Отзывы</Link>
                  <Link href="https://t.me/company_GM" target="_blank" aria-label="Написать в Telegram">
                    <button className="bg-[#0088cc] text-white px-4 py-2 rounded-lg font-medium inline-flex align-items justify-center tracking-tight">
                      Telegram
                    </button>
                  </Link>
                </nav>
              </div>
            </div>
          </div>
        </header>
         
        <main role="main">
          {children}
        </main>
        <YandexMetrika />
        <footer className="bg-black text-[#BCBCBC] text-sm py-10 text-center" role="contentinfo">
          <div className="container">
            <div className="inline-flex relative before:content-[''] before:top-2 pt-2 before:bottom-0 before:w-full before:blur before:bg-[linear-gradient(to_right,#F87BFF,#FB92CF,#FFDD9B,#C2F0B1,#2FD8FE)] before:absolute">
              <CircleText />
            </div>
            <nav 
              className="flex flex-col md:flex-row md:justify-center gap-4 mt-6"
              aria-label="Дополнительная навигация"
            >
              <Link href="/">О нас</Link>
              <Link href="/contacts">Контакты</Link>
              <Link href="/services">Услуги</Link>
              <Link href="/testimonials">Отзывы</Link>
            </nav>
            <div className="flex justify-center gap-6 mt-6">
              <a 
                href="https://t.me/company_GM" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Telegram компании"
              >
                <SocialTelegram />
              </a>
              <a 
                href="https://wa.me/79639454036?phone=79639454036&type=phone" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="WhatsApp компании"
              >
                <SocialWapp />
              </a>
            </div>
            <p className="mt-6">
              &copy; 2025 Первая Зеленая, Inc. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}