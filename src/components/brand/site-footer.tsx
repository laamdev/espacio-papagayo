import { cn } from "@/lib/utils";
import { Logotype } from "./logo";

const tabs = [
	{
		label: "Un proyecto de",
		name: "juanserrano.studio",
		href: "https://juanserrano.studio",
		className: "z-30 bg-card text-foreground",
	},
	{
		label: "@espaciopapagayo",
		name: "Instagram",
		href: "https://www.instagram.com/espaciopapagayo/",
		className: "z-20 bg-foreground text-background",
	},
	{
		label: "info@espaciopapagayo.com",
		name: "Contacto",
		href: "mailto:info@espaciopapagayo.com",
		className: "z-10 bg-background text-primary",
	},
];

/** Pie con las lengüetas de la gama cromática: blanco, negro, crema y azul. */
export function SiteFooter() {
	return (
		<footer className="flex flex-col bg-primary text-primary-foreground lg:h-96 lg:flex-row">
			{tabs.map(({ label, name, href, className }, index) => (
				<a
					key={name}
					href={href}
					{...(href.startsWith("https") && {
						target: "_blank",
						rel: "noopener noreferrer",
					})}
					className={cn(
						"relative flex flex-col justify-between gap-10 rounded-b-[2.5rem] p-6 outline-none transition-[flex-grow] duration-500 ease-out focus-visible:underline lg:min-w-0 lg:flex-1 lg:rounded-r-[4rem] lg:rounded-bl-none lg:p-10 lg:hover:grow-[1.35] motion-reduce:transition-none",
						index > 0 && "-mt-10 pt-16 lg:-ml-16 lg:mt-0 lg:pl-26 lg:pt-10",
						className,
					)}
				>
					<span className="tw-meta break-words">{label}</span>
					<span className="tw-display text-[clamp(1.75rem,2.3vw,2.75rem)] normal-case">
						{name}
					</span>
				</a>
			))}
			<div className="flex items-end justify-between gap-6 p-6 pt-12 lg:flex-1 lg:flex-col lg:p-10">
				<Logotype
					variant="isotype"
					className="h-auto w-36 min-w-0 lg:w-full lg:max-w-60"
				/>
				<p className="tw-meta shrink-0 text-right">
					C/ Papagayo Nº16
					<br />
					©2026 (Carabanchel)
				</p>
			</div>
		</footer>
	);
}
