import type { StoryblokBlock } from "./types";

interface FeatureProps {
	blok: StoryblokBlock;
}

export function Feature(props: FeatureProps) {
	return (
		<article class="island-shell feature-card rise-in rounded-2xl p-5 mt-4">
			<h2 class="text-base font-semibold">{props.blok.name}</h2>
		</article>
	);
}
