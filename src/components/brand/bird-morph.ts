import { birdFrames } from "./bird-frames";
import { birdPath } from "./logo-paths";

/** Último paso del morph: el símbolo definitivo. */
export const BIRD_FINAL = birdFrames.length - 1;

/**
 * Silueta en un punto del morph, de 0 (papagayo detallado) a `BIRD_FINAL`.
 * Al llegar al final devuelve el trazado original del logo, no la interpolación.
 */
export function birdPathAt(progress: number) {
	if (progress >= BIRD_FINAL) return birdPath;

	const step = Math.max(0, Math.floor(progress));
	const mix = Math.max(0, progress) - step;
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
