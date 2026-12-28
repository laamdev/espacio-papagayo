export const SITE_URL = "https://espaciopapagayo.com";

export const site = {
	name: "Espacio Papagayo",
	title: "Espacio Papagayo | Ebanistería y diseño en Carabanchel, Madrid",
	description:
		"Espacio colaborativo de diseño y producción de proyectos en madera. Ebanistería y diseño, espacios y talleres en C/ Papagayo Nº16, Carabanchel (Madrid).",
	email: "info@espaciopapagayo.com",
	instagram: "https://www.instagram.com/espaciopapagayo/",
};

/**
 * Ficha del negocio para los buscadores. Faltan el código postal, el teléfono y el
 * horario: se añaden cuando los confirme Espacio Papagayo.
 */
export const businessJsonLd = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": `${SITE_URL}/#website`,
			name: site.name,
			url: `${SITE_URL}/`,
			inLanguage: "es",
			publisher: { "@id": `${SITE_URL}/#business` },
		},
		{
			"@type": "LocalBusiness",
			"@id": `${SITE_URL}/#business`,
			name: site.name,
			description: site.description,
			url: `${SITE_URL}/`,
			email: site.email,
			logo: `${SITE_URL}/web-app-manifest-512x512.png`,
			image: `${SITE_URL}/images/cover.webp`,
			address: {
				"@type": "PostalAddress",
				streetAddress: "Calle Papagayo, 16 (Carabanchel)",
				addressLocality: "Madrid",
				addressRegion: "Madrid",
				addressCountry: "ES",
			},
			founder: {
				"@type": "Organization",
				name: "Juan Serrano Studio",
				url: "https://juanserrano.studio",
			},
			sameAs: [site.instagram],
		},
	],
};
