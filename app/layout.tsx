import type { Metadata } from "next";
import { Montserrat, Orbitron } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-base",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gabrielsantos-portfolio.vercel.app"),
  title: {
    default: "Gabriel dos Santos | Desenvolvedor Full-Stack & Dados",
    template: "%s | Gabriel dos Santos",
  },
  description:
    "Portfólio de Gabriel dos Santos, Desenvolvedor com foco em aplicações web e mobile, integração de APIs REST, bancos de dados e Business Intelligence. Projetos em React, Next.js, TypeScript, Java, SQL e Power BI.",
  keywords: [
    "Gabriel dos Santos",
    "Desenvolvedor Full-Stack",
    "Desenvolvedor Júnior",
    "Desenvolvedor Web",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Java",
    "Spring Boot",
    "SQL",
    "APIs REST",
    "Power BI",
    "Business Intelligence",
    "UI/UX",
    "Portfólio",
    "Boituva",
    "São Paulo",
  ],
  authors: [{ name: "Gabriel dos Santos", url: "https://gabrielsantos-portfolio.vercel.app" }],
  creator: "Gabriel dos Santos",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://gabrielsantos-portfolio.vercel.app",
    siteName: "Gabriel dos Santos",
    title: "Gabriel dos Santos | Desenvolvedor Full-Stack & Dados",
    description:
      "Desenvolvimento web e mobile, integração de APIs REST, bancos de dados e dashboards em Power BI.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Portfólio de Gabriel dos Santos — Desenvolvedor Full-Stack & Dados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel dos Santos | Desenvolvedor Full-Stack & Dados",
    description:
      "Desenvolvimento web e mobile, integração de APIs REST, bancos de dados e dashboards em Power BI.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gabriel dos Santos",
  url: "https://gabrielsantos-portfolio.vercel.app",
  jobTitle: "Desenvolvedor Júnior",
  // worksFor: {
  //   "@type": "Organization",
  //   name: "BR Conecta",
  // },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "FIAP",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Boituva",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: [
    "https://github.com/GabrielSantos15",
    "https://www.linkedin.com/in/gabrielsantos1509/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <html lang="pt-BR" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${montserrat.variable} ${orbitron.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            duration={4000}
            theme="dark"
          />
        </ThemeProvider>
      </body>
    </html>
  );
}