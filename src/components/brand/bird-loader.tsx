import { cn } from "@/lib/utils";
import { birdFrames } from "./bird-frames";
import { BIRD_FINAL, birdPathAt } from "./bird-morph";

const DURATION = 1.1;
// Sin la mancha: del boceto al logo.
const phases = birdFrames.slice(0, BIRD_FINAL + 1);

/**
 * Indicador de carga: las fases del dibujo, del boceto al logo, en bucle. Va solo
 * con CSS porque React no hidrata los fallbacks de Suspense que llegan del
 * servidor, así que aquí un efecto no llegaría a ejecutarse.
 */
export function BirdLoader({ className }: { className?: string }) {
	return (
		<div role="status" className={cn("w-24", className)}>
			<svg aria-hidden="true" viewBox="0 17 172 185" fill="currentColor">
				{phases.map((_, step) => {
					const d = birdPathAt(step);
					return (
						<path
							key={d}
							d={d}
							className={cn(
								"animate-bird-step motion-reduce:animate-none",
								step !== BIRD_FINAL && "opacity-0",
							)}
							style={{
								animationDuration: `${DURATION}s`,
								// El milisegundo evita que dos fases coincidan en el cambio.
								animationDelay: `${(step / phases.length - 1) * DURATION - 0.001}s`,
							}}
						/>
					);
				})}
			</svg>
			<span className="sr-only">Cargando…</span>
		</div>
	);
}
