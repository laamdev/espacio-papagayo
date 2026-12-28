import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Logotype } from "@/components/brand/logo";
import { SiteFooter } from "@/components/brand/site-footer";
import { Wave } from "@/components/brand/wave";
import { TierForm } from "@/components/crowdfunding/tier-form";
import {
	type CampaignStatus,
	campaign,
	formatCents,
	getCampaignStatus,
	getDaysLeft,
	isCampaignAnnounced,
	type Tier,
} from "@/lib/campaign";
import { getCampaignProgress } from "@/lib/campaign-progress";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
	title: campaign.name,
	description: campaign.summary,
	alternates: { canonical: "/crowdfunding" },
	...(!isCampaignAnnounced && { robots: { index: false } }),
};

const shortDate = new Intl.DateTimeFormat("es-ES", {
	day: "numeric",
	month: "long",
	timeZone: "Europe/Madrid",
});

export default function CrowdfundingPage() {
	return (
		<main className="flex min-h-[100dvh] flex-col">
			<header className="relative flex flex-col bg-primary text-primary-foreground lg:min-h-[44rem]">
				<div className="relative z-10 flex flex-1 flex-col justify-between gap-14 p-6 lg:w-[68%] lg:p-10">
					<nav className="flex items-center gap-6">
						<Link
							href="/"
							className="tw-animation min-w-0 hover:text-primary-foreground/60"
						>
							<Logotype
								variant="inline"
								className="h-auto w-56 max-w-full lg:w-[19rem]"
							/>
						</Link>
						<Link
							href="/crowdfunding/condiciones"
							className="tw-meta underline-offset-4 hover:underline"
						>
							Condiciones
						</Link>
					</nav>

					<div className="flex flex-col gap-6">
						<h1 className="tw-display text-[clamp(2.9rem,8.6vw,8.5rem)]">
							{campaign.name}
						</h1>
						<p className="max-w-xl text-lg font-bold leading-snug">
							{campaign.summary}
						</p>
					</div>

					<Suspense fallback={<ProgressSkeleton />}>
						<Progress />
					</Suspense>
				</div>

				<div className="relative h-56 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[34%]">
					<Image
						src="/images/madera-anillos.webp"
						alt=""
						fill
						priority
						sizes="(min-width: 1024px) 34vw, 100vw"
						className="object-cover"
					/>
					<Wave
						direction="horizontal"
						className="-top-px left-0 h-20 w-full text-primary lg:hidden"
					/>
					<Wave
						direction="vertical"
						className="-left-px top-0 hidden h-full w-[42%] -scale-x-100 text-primary lg:block"
					/>
				</div>
			</header>

			<section
				aria-labelledby="recompensas"
				className="flex w-full flex-1 flex-col gap-10 px-6 py-16 lg:px-10 lg:py-24"
			>
				<h2
					id="recompensas"
					className="tw-display text-[clamp(2.5rem,12vw,7rem)] text-primary"
				>
					Recompensas
				</h2>
				<Suspense fallback={<RewardsSkeleton />}>
					<Rewards />
				</Suspense>
				<p className="tw-meta text-primary">
					Pago seguro con Stripe: tarjeta, Apple Pay y Google Pay.
					<br />
					¿Dudas? Escríbenos a{" "}
					<a
						href="mailto:info@espaciopapagayo.com"
						className="underline underline-offset-4 hover:no-underline"
					>
						info@espaciopapagayo.com
					</a>
				</p>
			</section>

			<SiteFooter />
		</main>
	);
}

async function Progress() {
	await connection();
	const now = new Date();
	const status = getCampaignStatus(now);
	const { raised, backers } = await getCampaignProgress();
	const goal = campaign.goal * 100;
	const percent = Math.floor((raised / goal) * 100);

	return (
		<div className="flex flex-col gap-4">
			<div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
				<p className="flex flex-wrap items-baseline gap-x-3">
					<span className="tw-display text-6xl lg:text-8xl">
						{formatCents(raised)}
					</span>
					<span className="tw-meta">de {formatCents(goal)}</span>
				</p>
				<dl className="flex gap-10">
					<div className="flex flex-col-reverse">
						<dt className="tw-meta">
							{backers === 1 ? "aportación" : "aportaciones"}
						</dt>
						<dd className="font-display text-3xl font-black">{backers}</dd>
					</div>
					<div className="flex flex-col-reverse">
						<dt className="tw-meta">{statusCaption(status, now)}</dt>
						<dd className="font-display text-3xl font-black">
							{statusValue(status, now)}
						</dd>
					</div>
				</dl>
			</div>
			<div
				role="progressbar"
				aria-label="Progreso de la campaña"
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={percent}
				className="h-10 overflow-hidden rounded-full border-4 border-primary-foreground p-1"
			>
				<div
					className="h-full rounded-full bg-primary-foreground transition-[width] duration-700"
					style={{ width: `${Math.min(percent, 100)}%` }}
				/>
			</div>
			<p className="tw-meta">{percent} % del objetivo</p>
		</div>
	);
}

function statusValue(status: CampaignStatus, now: Date) {
	if (status === "upcoming") {
		return campaign.startsAt
			? shortDate.format(new Date(campaign.startsAt))
			: "Próximamente";
	}
	if (status === "closed") return "Cerrada";
	return getDaysLeft(now) ?? "—";
}

function statusCaption(status: CampaignStatus, now: Date) {
	if (status === "upcoming") {
		return campaign.startsAt ? "fecha de inicio" : "fecha por anunciar";
	}
	if (status === "closed") return "campaña terminada";
	return getDaysLeft(now) === 1 ? "día restante" : "días restantes";
}

async function Rewards() {
	await connection();
	const status = getCampaignStatus(new Date());
	const { byTier } = await getCampaignProgress();

	return (
		<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{campaign.tiers.map((tier, index) => {
				const left =
					tier.stock === undefined
						? undefined
						: Math.max(0, tier.stock - (byTier[tier.id] ?? 0));
				const soldOut = left === 0;

				return (
					<li
						key={tier.id}
						className={cn(
							"flex min-h-96 flex-col justify-between gap-10 rounded-[2.5rem] bg-(--tile-paper) p-7 text-(--tile-ink) lg:rounded-[3.5rem] lg:p-9",
							tileTone(tier),
						)}
					>
						<div className="flex flex-col gap-4">
							<div className="flex items-center justify-between gap-4">
								<span className="tw-pill px-3 text-sm">
									{String(index + 1).padStart(2, "0")}
								</span>
								{left !== undefined && (
									<span className="tw-meta">
										{soldOut ? "Agotada" : `Quedan ${left} de ${tier.stock}`}
									</span>
								)}
							</div>
							<h3 className="text-xl font-extrabold uppercase leading-tight">
								{tier.name}
							</h3>
							<p className="tw-display text-[clamp(3rem,5vw,5rem)]">
								{tier.price === undefined
									? "Importe libre"
									: formatCents(tier.price * 100)}
							</p>
							{tier.description && (
								<p className="font-bold leading-snug">{tier.description}</p>
							)}
						</div>
						<TierForm
							tierId={tier.id}
							disabled={status !== "open" || soldOut}
							label={buttonLabel(tier, status, soldOut)}
							freeAmount={
								tier.price === undefined ? campaign.freeAmount : undefined
							}
						/>
					</li>
				);
			})}
		</ul>
	);
}

/** Azul para casi todas; blanco y negro, los acentos, para las singulares. */
function tileTone(tier: Tier) {
	if (tier.price === undefined) {
		return "[--tile-ink:var(--ep-cream)] [--tile-paper:var(--ep-black)]";
	}
	if (tier.id === "edicion-especial") {
		return "[--tile-ink:var(--ep-blue)] [--tile-paper:var(--ep-white)]";
	}
	return "[--tile-ink:var(--ep-cream)] [--tile-paper:var(--ep-blue)]";
}

function buttonLabel(tier: Tier, status: CampaignStatus, soldOut: boolean) {
	if (status === "upcoming") return "Próximamente";
	if (status === "closed") return "Campaña cerrada";
	if (soldOut) return "Agotada";
	return tier.price === undefined ? "Aportar" : "Elegir";
}

function ProgressSkeleton() {
	return (
		<div className="flex animate-pulse flex-col gap-4" aria-hidden>
			<div className="h-16 w-64 rounded-full bg-primary-foreground/15" />
			<div className="h-8 rounded-full bg-primary-foreground/15" />
			<div className="h-4 w-28 rounded-full bg-primary-foreground/15" />
		</div>
	);
}

function RewardsSkeleton() {
	return (
		<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
			{campaign.tiers.map((tier) => (
				<li
					key={tier.id}
					className="h-96 animate-pulse rounded-[2.5rem] bg-primary/15 lg:rounded-[3.5rem]"
				/>
			))}
		</ul>
	);
}
