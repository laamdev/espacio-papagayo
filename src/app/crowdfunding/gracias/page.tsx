import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { BirdLoader } from "@/components/brand/bird-loader";
import { Logotype } from "@/components/brand/logo";
import { Wave } from "@/components/brand/wave";
import { campaign, formatCents, getTier } from "@/lib/campaign";
import { getStripe, isStripeConfigured } from "@/lib/stripe";

export const metadata: Metadata = {
	title: "Gracias",
	robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function ThanksPage({
	searchParams,
}: {
	searchParams: SearchParams;
}) {
	return (
		<main className="relative flex min-h-[100dvh] flex-col bg-primary text-primary-foreground">
			<div className="relative z-10 flex w-full flex-1 flex-col gap-16 p-6 lg:w-[68%] lg:gap-24 lg:p-10">
				<Link
					href="/"
					className="tw-animation w-fit hover:text-primary-foreground/60"
				>
					<Logotype variant="inline" className="h-6 w-auto lg:h-8" />
				</Link>
				<Suspense
					fallback={<BirdLoader className="my-auto w-32 self-center" />}
				>
					<Summary searchParams={searchParams} />
				</Suspense>
			</div>
			<div className="relative h-56 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[34%]">
				<Image
					src="/images/madera-anillos.webp"
					alt=""
					fill
					sizes="(min-width: 1024px) 34vw, 100vw"
					className="object-cover"
				/>
				<Wave
					direction="horizontal"
					className="-top-px left-0 h-20 w-full lg:hidden text-primary"
				/>
				<Wave
					direction="vertical"
					className="-left-px top-0 hidden h-full w-[42%] -scale-x-100 text-primary lg:block"
				/>
			</div>
		</main>
	);
}

async function Summary({ searchParams }: { searchParams: SearchParams }) {
	const { session_id: sessionId } = await searchParams;
	const session = await findSession(sessionId);

	if (!session) {
		return (
			<Message title="No encontramos tu aportación">
				Si acabas de pagar, revisa el recibo que te ha llegado por email o
				escríbenos a info@espaciopapagayo.com.
			</Message>
		);
	}

	const tier = getTier(session.metadata?.tier ?? "");
	const name = session.customer_details?.name?.split(" ")[0];
	const email = session.customer_details?.email;
	const shipping = session.shipping_cost?.amount_total ?? 0;
	const paid = session.payment_status === "paid";

	return (
		<div className="flex flex-col gap-10">
			<Message title={name ? `Gracias, ${name}` : "Gracias"}>
				{paid
					? "Tu aportación se ha registrado correctamente."
					: "Estamos esperando la confirmación del pago. Te avisaremos por email."}
				{email && ` Te hemos enviado el recibo a ${email}.`}
			</Message>

			<dl className="grid gap-4 border-t-[3px] border-primary-foreground pt-6 sm:grid-cols-3">
				<Detail label="Recompensa" value={tier?.name ?? "—"} />
				<Detail
					label="Importe"
					value={formatCents(session.amount_subtotal ?? 0)}
				/>
				{shipping > 0 && <Detail label="Envío" value={formatCents(shipping)} />}
			</dl>

			<Link
				href="/crowdfunding"
				className="tw-pill tw-animation hover:border-primary-foreground hover:bg-primary-foreground hover:text-primary"
			>
				Volver a la campaña
			</Link>
		</div>
	);
}

async function findSession(sessionId: string | string[] | undefined) {
	if (typeof sessionId !== "string" || !sessionId.startsWith("cs_"))
		return null;
	if (!isStripeConfigured()) return null;
	try {
		const session = await getStripe().checkout.sessions.retrieve(sessionId);
		return session.metadata?.campaign === campaign.id ? session : null;
	} catch {
		return null;
	}
}

function Message({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<div className="flex flex-col gap-6">
			<h1 className="tw-display text-[clamp(2.6rem,7vw,7rem)]">{title}</h1>
			<p className="max-w-xl text-lg font-bold leading-snug">{children}</p>
		</div>
	);
}

function Detail({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex flex-col gap-1">
			<dt className="tw-meta">{label}</dt>
			<dd className="text-xl font-extrabold">{value}</dd>
		</div>
	);
}
