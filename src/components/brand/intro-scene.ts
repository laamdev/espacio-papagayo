import { BIRD_BLOB, birdPathAt } from "./bird-morph";
import { pieces } from "./logo-pieces";

type Place = { x: number; y: number; scale: number };

/** Progreso de cada tramo de la intro. */
export type Scene = {
	/** `BIRD_BLOB` → `BIRD_DETAILED` → `BIRD_FINAL`: mancha, papagayo y símbolo. */
	morph: number;
	/** 0 → 1: el símbolo pasa del centro a su sitio en el isotipo. */
	settle: number;
	/** 0 → 1: la píldora sube y se estira, y la P baja a su línea. */
	open: number;
	/** 0 → 1: la P corre a la izquierda y saca detrás el resto de la palabra. */
	slide: number;
	/** 0 → 1: el papagayo vuela hasta su sitio bajo el logotipo. */
	flight: number;
	/** Centro y escala del papagayo en la portada, en coordenadas del logotipo. */
	landing: Place;
};

export const initialScene: Scene = {
	morph: BIRD_BLOB,
	settle: 0,
	open: 0,
	slide: 0,
	flight: 0,
	landing: { x: 556, y: 420, scale: 1 },
};

const START_SCALE = 2.6;
// Centro del pájaro dentro del isotipo y centro del logotipo.
const BIRD_CENTER = { x: 85, y: 109 };
const STAGE_CENTER = { x: 556.75, y: 149 };
// La palabra se destapa desde dentro de la primera P, antes del pie de la A.
const WORD_START = 88;
const WORD_END = 1100;

const mix = (from: number, to: number, t: number) => from + (to - from) * t;

function transform({ x, y, scale }: Place) {
	return `translate(${x} ${y}) scale(${scale})`;
}

/** Del isotipo al logotipo, con `x` a su propio ritmo para no pisar la píldora. */
function travel(
	piece: { isotype: Place; logotype: Place },
	t: number,
	tx = t,
): Place {
	return {
		x: mix(piece.isotype.x, piece.logotype.x, tx),
		y: mix(piece.isotype.y, piece.logotype.y, t),
		scale: mix(piece.isotype.scale, piece.logotype.scale, t),
	};
}

/** Atributos SVG de cada elemento de la intro para un punto de la animación. */
export function sceneAttributes({
	morph,
	settle,
	open,
	slide,
	flight,
	landing,
}: Scene) {
	const birdScale = mix(START_SCALE, 1, settle);
	const birdX = mix(STAGE_CENTER.x, pieces.bird.x + BIRD_CENTER.x, settle);
	const birdY = mix(STAGE_CENTER.y, pieces.bird.y + BIRD_CENTER.y, settle);

	const { isotype: ring, logotype: pill } = pieces.pill;
	const height = mix(ring.height, pill.height, open);

	const p = travel(pieces.p, open, slide);

	return {
		bird: {
			d: birdPathAt(morph),
			transform: `${transform({
				x: mix(birdX, landing.x, flight),
				y: mix(birdY, landing.y, flight),
				scale: mix(birdScale, landing.scale, flight),
			})} translate(${-BIRD_CENTER.x} ${-BIRD_CENTER.y})`,
		},
		pill: {
			x: mix(ring.x, pill.x, open),
			y: mix(ring.y, pill.y, open),
			width: mix(ring.width, pill.width, open),
			height,
			rx: height / 2,
			"stroke-width": mix(ring.stroke, pill.stroke, open),
		},
		e: { transform: transform(travel(pieces.e, open)) },
		p: { transform: transform(p) },
		registered: {
			transform: transform(travel(pieces.registered, open, slide)),
		},
		// La palabra viaja pegada a la P y se va destapando hacia la derecha.
		word: {
			transform: `translate(${p.x - pieces.p.logotype.x} ${p.y - pieces.p.logotype.y})`,
		},
		wordClip: { width: slide === 0 ? 0 : mix(WORD_START, WORD_END, slide) },
	};
}
