import { For } from "solid-js";
import type { StoryblokBlock } from "./types";
import { Teaser } from "./Teaser";
import { Grid } from "./Grid";
import { Feature } from "./Feature";

interface StoryRendererProps {
	blok: StoryblokBlock;
	site: string;
}

export function StoryRenderer(props: StoryRendererProps) {
	switch (props.blok.component) {
		case "page":
			return (
				<For each={props.blok.body ?? []}>
					{(blok) => <StoryRenderer blok={blok} site={props.site} />}
				</For>
			);

		case "teaser":
			return <Teaser blok={props.blok} site={props.site} />;

		case "grid":
			return <Grid blok={props.blok} site={props.site} />;

		case "feature":
			return <Feature blok={props.blok} />;

		default:
			return null;
	}
}
