import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Gabarito, Nunito } from "next/font/google";
import { introScript } from "@/components/brand/intro-state";
import { SITE_URL, site } from "@/lib/site";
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

// Cada página pone su título, su descripción y su canonical; Next los copia a la
// tarjeta para compartir si aquí no se fijan.
export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: site.name,
		template: `%s | ${site.name}`,
	},
	description: site.description,
	applicationName: site.name,
	authors: [{ name: "Juan Serrano Studio", url: "https://juanserrano.studio" }],
	openGraph: {
		type: "website",
		locale: "es_ES",
		siteName: site.name,
		images: [
			{
				url: "/images/og.jpg",
				width: 1200,
				height: 630,
				alt: "Logotipo de Espacio Papagayo junto a un corte de madera",
			},
		],
	},
	twitter: { card: "summary_large_image" },
	robots: {
		"max-image-preview": "large",
		"max-snippet": -1,
		"max-video-preview": -1,
	},
};

export const viewport: Viewport = {
	themeColor: "#0047bb",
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
				{children}
			</body>
		</html>
	);
}
