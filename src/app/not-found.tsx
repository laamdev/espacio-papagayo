import type { Metadata } from "next";
import Link from "next/link";
import { Bird, Logotype } from "@/components/brand/logo";

export const metadata: Metadata = {
	title: "Página no encontrada",
};

export default function NotFound() {
	return (
		<main className="flex min-h-[100dvh] flex-col justify-between gap-16 bg-primary p-6 text-primary-foreground lg:p-10">
			<Link
				href="/"
				className="tw-animation w-fit hover:text-primary-foreground/60"
			>
				<Logotype variant="inline" className="h-6 w-auto lg:h-8" />
			</Link>
			<div className="flex flex-col items-start gap-8">
				<Bird className="w-24 lg:w-36" />
				<h1 className="tw-display text-[clamp(2.6rem,8vw,8rem)]">
					Página no encontrada
				</h1>
				<Link
					href="/"
					className="tw-pill tw-animation hover:border-primary-foreground hover:bg-primary-foreground hover:text-primary"
				>
					Volver al inicio
				</Link>
			</div>
		</main>
	);
}
