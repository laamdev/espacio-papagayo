import { cn } from "@/lib/utils";

/**
 * Borde orgánico entre foto y color de la fase de diseño (pág. 16). Se coloca
 * sobre el canto de la foto y toma el color del texto.
 */
export function Wave({
	direction,
	className,
}: {
	/** `vertical`: el color queda a la derecha. `horizontal`: queda arriba. */
	direction: "vertical" | "horizontal";
	className?: string;
}) {
	const vertical = direction === "vertical";

	return (
		<svg
			aria-hidden="true"
			viewBox={vertical ? "0 0 100 600" : "0 0 600 100"}
			preserveAspectRatio="none"
			fill="currentColor"
			className={cn("pointer-events-none absolute", className)}
		>
			<path
				d={
					vertical
						? "M27-1C33 40 34 70 28 105C20 135 12 140 13 160C14 210 24 235 33 270C45 310 58 340 62 400C66 460 66 480 72 520C78 555 90 580 97 601H101V-1Z"
						: "M-1 27C40 33 70 34 105 28C135 20 140 12 160 13C210 14 235 24 270 33C310 45 340 58 400 62C460 66 480 66 520 72C555 78 580 90 601 97V-1H-1Z"
				}
			/>
		</svg>
	);
}
