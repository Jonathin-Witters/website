import { For } from "solid-js";
import type { StoryblokBlock } from "./types";
import { StoryRenderer } from "./StoryRenderer";

interface GridProps {
	blok: StoryblokBlock;
	site: string;
}

export function Grid(props: GridProps) {
	return (
		<section class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
			<For each={props.blok.columns ?? []}>
				{(column) => <StoryRenderer blok={column} site={props.site} />}
			</For>
		</section>
	);
}
