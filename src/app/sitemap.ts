import type { MetadataRoute } from "next";
import { isCampaignAnnounced } from "@/lib/campaign";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{ url: `${SITE_URL}/` },
		...(isCampaignAnnounced ? [{ url: `${SITE_URL}/crowdfunding` }] : []),
	];
}
