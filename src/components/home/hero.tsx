"use client";

import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Intro } from "@/components/brand/intro";
import { Bird, Logotype } from "@/components/brand/logo";
import { Wave } from "@/components/brand/wave";

const fadeUp = {
	hidden: { opacity: 0, y: 16 },
	visible: { opacity: 1, y: 0 },
};

export function Hero() {
	const logo = useRef<HTMLHeadingElement>(null);
	const bird = useRef<HTMLDivElement>(null);
	const [intro, setIntro] = useState<{ skipped: boolean } | null>(null);
	// Tras la intro, el texto espera a que el telón haya subido casi del todo.
	const entrance = {
		variants: fadeUp,
		initial: "hidden",
		animate: intro ? "visible" : "hidden",
		transition: {
			duration: 0.7,
			delay: intro?.skipped ? 0 : 0.75,
			ease: "easeOut",
		},
	} as const;

	return (
		<MotionConfig reducedMotion="user">
			<Intro logo={logo} bird={bird} onReveal={setIntro} />
			<section className="relative flex min-h-[100svh] flex-col bg-primary text-primary-foreground lg:flex-row-reverse">
				<div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-16 lg:w-[56%] lg:flex-none lg:gap-10 lg:px-10">
					{/* El logo y el papagayo no llevan entrada: la intro los deja puestos. */}
					<h1 ref={logo} className="w-full max-w-[40rem]">
						<Logotype variant="centered" className="h-auto w-full" />
					</h1>
					<div className="grid w-full max-w-[40rem] grid-cols-[1fr_auto_1fr] items-center gap-4 text-center text-[clamp(0.8rem,1.55vw,1.4rem)] font-extrabold uppercase leading-[1.1] lg:gap-8">
						<motion.p {...entrance}>
							Ebanistería
							<br />y diseño
						</motion.p>
						<div ref={bird} className="w-[clamp(3.5rem,7vw,6rem)]">
							<Bird className="h-auto w-full" />
						</div>
						<motion.p {...entrance}>
							Espacios
							<br />y talleres
						</motion.p>
					</div>
					<motion.p {...entrance} className="tw-meta text-center lg:text-sm">
						C/ Papagayo Nº16
						<br />
						©2026 (Carabanchel)
					</motion.p>
				</div>

				<div className="relative min-h-[45svh] lg:min-h-0 lg:w-[44%]">
					<div className="absolute inset-0 overflow-hidden">
						<Image
							src="/images/cover.webp"
							alt="Silla de madera junto a una ventana"
							fill
							priority
							sizes="(min-width: 1024px) 44vw, 100vw"
							className="object-cover"
						/>
					</div>
					<Wave
						direction="horizontal"
						className="-top-px left-0 h-24 w-full text-primary lg:hidden"
					/>
					<Wave
						direction="vertical"
						className="-right-px top-0 hidden h-full w-[34%] text-primary lg:block"
					/>
					<Seal />
				</div>
			</section>
		</MotionConfig>
	);
}

/** Sello giratorio de «Coming soon». */
function Seal() {
	return (
		<div className="pointer-events-none absolute bottom-6 left-6 grid size-32 place-items-center rounded-full bg-background text-primary lg:bottom-10 lg:left-10 lg:size-40">
			<svg
				viewBox="0 0 100 100"
				role="img"
				aria-label="Coming soon"
				className="col-start-1 row-start-1 h-full w-full animate-spin-slow motion-reduce:animate-none"
			>
				<defs>
					<path
						id="seal-curve"
						d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
						fill="none"
					/>
				</defs>
				<text
					className="fill-current font-display text-[11px] font-black uppercase"
					xmlSpace="preserve"
				>
					<textPath
						href="#seal-curve"
						startOffset="0"
						textLength="232.4"
						lengthAdjust="spacing"
					>
						{"Coming soon • Coming soon • "}
					</textPath>
				</text>
			</svg>
			<Bird className="col-start-1 row-start-1 w-[36%]" />
		</div>
	);
}
