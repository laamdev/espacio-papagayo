import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Las páginas ocultas llevan `noindex`. No se bloquean aquí porque entonces el
// buscador no podría leer esa etiqueta.
export default function robots(): MetadataRoute.Robots {
	return {
		rules: { userAgent: "*", allow: "/", disallow: "/api/" },
		sitemap: `${SITE_URL}/sitemap.xml`,
	};
}
