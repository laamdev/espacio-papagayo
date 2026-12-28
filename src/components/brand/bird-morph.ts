import { birdFrames } from "./bird-frames";
import { birdPath } from "./logo-paths";

/** Pasos del morph: papagayo detallado, símbolo definitivo y mancha. */
export const BIRD_DETAILED = 0;
export const BIRD_FINAL = 4;
export const BIRD_BLOB = 5;

/**
 * Silueta en un punto del morph, entre `BIRD_DETAILED` y `BIRD_BLOB`. En
 * `BIRD_FINAL` devuelve el trazado original del logo, no la interpolación.
 */
export function birdPathAt(progress: number) {
	if (progress === BIRD_FINAL) return birdPath;

	const clamped = Math.min(Math.max(progress, BIRD_DETAILED), BIRD_BLOB);
	const step = Math.min(Math.floor(clamped), BIRD_BLOB - 1);
	const mix = clamped - step;
	const from = birdFrames[step];
	const to = birdFrames[step + 1];

	let d = "";
	for (let i = 0; i < from.length; i += 2) {
		const x = from[i] + (to[i] - from[i]) * mix;
		const y = from[i + 1] + (to[i + 1] - from[i + 1]) * mix;
		d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
	}
	return `${d}Z`;
}
