import type { StoryblokBlock } from "./types";

interface TeaserProps {
	blok: StoryblokBlock;
	site: string;
}

function getTag(site: string) {
	switch (site) {
		case "home":
			return "Hi, I'm";
		case "about":
			return "Cool stuff";
		case "contact":
			return "Here's how you can";
		default:
			return "";
	}
}

export function Teaser(props: TeaserProps) {
	return (
		<section class="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
			<div class="pointer-events-none absolute -right-24 -top-24 h-76 w-76 rounded-full bg-[radial-gradient(circle,var(--lavender),transparent_66%)]" />

			<div class="relative z-10">
				<p class="island-kicker mb-3">{getTag(props.site)}</p>

				<h1 class="display-title max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight sm:text-6xl">
					{props.blok.headline}
				</h1>
			</div>
		</section>
	);
}
