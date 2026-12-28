"use client";

import { motionValue, useAnimate } from "motion/react";
import { type RefObject, useEffect, useState } from "react";
import { BIRD_BLOB, BIRD_DETAILED, BIRD_FINAL } from "./bird-morph";
import { initialScene, type Scene, sceneAttributes } from "./intro-scene";
import { isIntroDone, markIntroDone } from "./intro-state";
import { logotypeCentered } from "./logo-paths";
import { pieces } from "./logo-pieces";

const EASE = [0.76, 0, 0.24, 1] as const;
const MAX_WAIT = 2500;
const MORPH = 2.4;
// Cuando empieza a formarse el isotipo: el símbolo ya está casi terminado.
const BUILD = MORPH - 0.1;
// Ancho del dibujo del papagayo en sus propias coordenadas (ver `Bird`).
const BIRD_WIDTH = 171;

/**
 * Espera a que la página termine de cargar (como mucho `MAX_WAIT` ms) y a que el
 * navegador haya pintado: si el morph arrancase antes, una carga lenta se lo
 * comería.
 */
async function pageReady() {
	if (document.readyState !== "complete") {
		await new Promise<void>((resolve) => {
			window.addEventListener("load", () => resolve(), { once: true });
			setTimeout(resolve, MAX_WAIT);
		});
	}
	await new Promise((resolve) =>
		requestAnimationFrame(() => requestAnimationFrame(resolve)),
	);
}

/**
 * Pantalla de carga. Una mancha se define hasta el papagayo de los bocetos y se
 * simplifica en el símbolo; se le suman la E y la P, y el isotipo se despliega en
 * el logotipo.
 * El conjunto viaja entonces hasta el `logo` y el `bird` de la portada y el telón
 * sube: como coinciden, solo cambia de color al pasar el borde.
 */
export function Intro({
	logo: logoTarget,
	bird: birdTarget,
	onReveal,
}: {
	logo: RefObject<HTMLElement | null>;
	bird: RefObject<HTMLElement | null>;
	/** Se llama cuando la portada debe entrar: al subir el telón o si no hay intro. */
	onReveal: (result: { skipped: boolean }) => void;
}) {
	const [scope, animate] = useAnimate<HTMLDivElement>();
	const [finished, setFinished] = useState(false);

	useEffect(() => {
		if (isIntroDone()) {
			onReveal({ skipped: true });
			setFinished(true);
			return;
		}

		let cancelled = false;
		const overlay = scope.current;
		const running: { stop: () => void }[] = [];

		const scene: Scene = { ...initialScene };
		function render() {
			for (const [part, attributes] of Object.entries(sceneAttributes(scene))) {
				const element = overlay.querySelector(`[data-part="${part}"]`);
				for (const [name, value] of Object.entries(attributes)) {
					element?.setAttribute(name, String(value));
				}
			}
		}
		function track(key: Exclude<keyof Scene, "landing">) {
			const value = motionValue(scene[key]);
			value.on("change", (latest) => {
				scene[key] = latest;
				render();
			});
			return value;
		}

		async function play() {
			await pageReady();
			const logo = overlay.querySelector("svg");
			if (cancelled || !logo) return;

			const stage = logo.getBoundingClientRect();
			const from = logoTarget.current?.getBoundingClientRect();
			const perch = birdTarget.current?.getBoundingClientRect();
			if (from && perch) {
				const unit = logotypeCentered.width / from.width;
				scene.landing = {
					x: (perch.left + perch.width / 2 - from.left) * unit,
					y: (perch.top + perch.height / 2 - from.top) * unit,
					scale: (perch.width * unit) / BIRD_WIDTH,
				};
			}

			const pop = { type: "spring", bounce: 0.4, duration: 0.5 } as const;
			const appear = { opacity: [0, 1], scale: [0.3, 1] };
			const build = [
				animate(
					track("morph"),
					// La forma cambia sobre todo entre la mancha y la fase 3; de ahí al
					// detalle son solo plumas, así que se reparte el tiempo a mano.
					[BIRD_BLOB, 4, 3, BIRD_DETAILED, BIRD_DETAILED, 3, BIRD_FINAL],
					{
						delay: 0.2,
						duration: MORPH,
						times: [0, 0.21, 0.36, 0.57, 0.67, 0.82, 1],
						ease: [
							"easeIn",
							"linear",
							"easeOut",
							"linear",
							"easeIn",
							"easeOut",
						],
					},
				),
				animate(track("settle"), 1, {
					delay: BUILD,
					duration: 0.55,
					ease: EASE,
				}),
				animate("[data-pop='e']", appear, { ...pop, delay: BUILD + 0.25 }),
				animate("[data-pop='p']", appear, { ...pop, delay: BUILD + 0.35 }),
				animate(
					"[data-pop='registered']",
					{ opacity: [0, 1] },
					{ delay: BUILD + 0.6, duration: 0.2 },
				),
				animate(track("flight"), 1, {
					delay: BUILD + 0.85,
					duration: 0.7,
					ease: EASE,
				}),
				animate(track("open"), 1, {
					delay: BUILD + 0.95,
					duration: 0.6,
					ease: EASE,
				}),
				animate(track("slide"), 1, {
					delay: BUILD + 1.2,
					duration: 0.7,
					ease: EASE,
				}),
				...pieces.spacio.map((_, index) =>
					animate(`[data-pop='spacio-${index}']`, appear, {
						...pop,
						duration: 0.4,
						delay: BUILD + 1.45 + index * 0.045,
					}),
				),
			];
			running.push(...build);
			await Promise.all(build);
			if (cancelled) return;

			const destination = logoTarget.current?.getBoundingClientRect() ?? stage;
			onReveal({ skipped: false });
			const exit = [
				animate(
					logo,
					{
						x: destination.left - stage.left,
						y: destination.top - stage.top,
						scale: destination.width / stage.width,
					},
					{ delay: 0.15, duration: 0.6, ease: EASE },
				),
				animate(
					overlay,
					{ clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"] },
					{ delay: 0.4, duration: 0.75, ease: EASE },
				),
			];
			running.push(...exit);
			await Promise.all(exit);
			if (cancelled) return;

			markIntroDone();
			setFinished(true);
		}
		play();

		return () => {
			cancelled = true;
			for (const controls of running) controls.stop();
		};
	}, [animate, scope, logoTarget, birdTarget, onReveal]);

	if (finished) return null;

	const start = sceneAttributes(initialScene);

	return (
		<div
			ref={scope}
			data-intro-overlay
			role="status"
			className="fixed inset-0 z-50 grid place-items-center bg-background text-primary"
		>
			<span className="sr-only">Cargando…</span>
			<svg
				aria-hidden="true"
				viewBox={`0 0 ${logotypeCentered.width} ${logotypeCentered.height}`}
				fill="currentColor"
				className="w-[min(86vw,52rem)] origin-top-left overflow-visible"
			>
				<defs>
					<clipPath id="intro-word">
						<rect data-part="wordClip" y="0" height="400" width="0" />
					</clipPath>
				</defs>
				<path data-part="bird" {...start.bird} />
				{/* La opacidad inicial va como atributo: Motion la anima como atributo en
				    SVG y una clase de CSS la pisaría. */}
				<g data-pop="e" opacity={0} className={popOrigin}>
					<rect data-part="pill" fill="none" stroke="currentColor" />
					<path data-part="e" d={pieces.e.d} />
				</g>
				{pieces.spacio.map((d, index) => (
					<path
						key={d}
						data-pop={`spacio-${index}`}
						d={d}
						opacity={0}
						className={popOrigin}
					/>
				))}
				<g data-part="word">
					<path d={pieces.papagayo} clipPath="url(#intro-word)" />
				</g>
				<g data-pop="p" opacity={0} className={popOrigin}>
					<path data-part="p" d={pieces.p.d} />
				</g>
				<g data-pop="registered" opacity={0}>
					<path data-part="registered" d={pieces.registered.d} />
				</g>
			</svg>
		</div>
	);
}

const popOrigin = "origin-center [transform-box:fill-box]";
