import {
	birdPath,
	isotype,
	logotypeCentered,
	logotypeInline,
} from "./logo-paths";

const logotypes = {
	centered: logotypeCentered,
	inline: logotypeInline,
	isotype,
};

/** Logotipo «Espacio Papagayo», o su isotipo. Toma el color del texto. */
export function Logotype({
	variant = "centered",
	className,
}: {
	variant?: keyof typeof logotypes;
	className?: string;
}) {
	const { width, height, d } = logotypes[variant];

	return (
		<svg
			role="img"
			aria-label="Espacio Papagayo"
			viewBox={`0 0 ${width} ${height}`}
			fill="currentColor"
			className={className}
		>
			<path d={d} />
		</svg>
	);
}

/** Símbolo del papagayo, decorativo. Toma el color del texto. */
export function Bird({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 17 171 185"
			fill="currentColor"
			className={className}
		>
			<path d={birdPath} />
		</svg>
	);
}
