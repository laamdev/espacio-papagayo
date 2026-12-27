import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Gabarito, Nunito } from "next/font/google";
import { introScript } from "@/components/brand/intro-state";
import "./globals.css";

// La marca usa NEWAKE (titulares) y Gotham Rounded Bold (secundaria), las dos de
// pago. Mientras no haya licencia web van las libres más parecidas; para poner las
// buenas basta con cambiar `display` y `sans` por `localFont`.
const display = Gabarito({
	subsets: ["latin"],
	variable: "--font-display",
	display: "swap",
});

const sans = Nunito({
	subsets: ["latin"],
	variable: "--font-sans",
	display: "swap",
});

const mono = Fragment_Mono({
	subsets: ["latin"],
	weight: "400",
	variable: "--font-mono",
	display: "swap",
});

const SITE_URL = "https://espaciopapagayo.com";
const DESCRIPTION =
	"Espacio colaborativo de diseño y producción de proyectos en madera";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: "Espacio Papagayo",
		template: "%s | Espacio Papagayo",
	},
	description: DESCRIPTION,
	applicationName: "Espacio Papagayo",
	keywords: [
		"Espacio Papagayo",
		"diseño en madera",
		"carpintería",
		"ebanistería",
		"muebles a medida",
		"Madrid",
	],
	authors: [{ name: "Juan Serrano Studio", url: "https://juanserrano.studio" }],
	alternates: {
		canonical: SITE_URL,
	},
	openGraph: {
		type: "website",
		locale: "es_ES",
		url: SITE_URL,
		siteName: "Espacio Papagayo",
		title: "Espacio Papagayo",
		description: DESCRIPTION,
		images: [
			{
				url: "/images/og.jpg",
				width: 1200,
				height: 630,
				alt: "Espacio Papagayo",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Espacio Papagayo",
		description: DESCRIPTION,
		images: ["/images/og.jpg"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
			"max-video-preview": -1,
		},
	},
};

export const viewport: Viewport = {
	themeColor: "#0047bb",
};

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: "Espacio Papagayo",
	alternateName: "@espaciopapagayo",
	description: DESCRIPTION,
	url: SITE_URL,
	email: "info@espaciopapagayo.com",
	logo: `${SITE_URL}/web-app-manifest-512x512.png`,
	image: `${SITE_URL}/images/cover.webp`,
	founder: {
		"@type": "Organization",
		name: "Juan Serrano Studio",
		url: "https://juanserrano.studio",
	},
	sameAs: ["https://www.instagram.com/espaciopapagayo/"],
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="es"
			// El script de la intro añade data-intro a <html> antes de hidratar.
			suppressHydrationWarning
			className={`${display.variable} ${sans.variable} ${mono.variable} h-full font-sans antialiased`}
		>
			<body className="flex min-h-full flex-col">
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: static script that must run before first paint
					dangerouslySetInnerHTML={{ __html: introScript }}
				/>
				<script
					type="application/ld+json"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data must be serialized into a script tag
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				{children}
			</body>
		</html>
	);
}
