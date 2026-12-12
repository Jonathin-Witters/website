import { createFileRoute } from "@tanstack/solid-router";
import { getHomeStory } from "../lib/cms/functions";
import { StoryRenderer } from "../components/content/StoryRenderer";
import type { StoryblokBlock } from "../components/content/types";

export const Route = createFileRoute("/")({
	loader: () => getHomeStory(),
	component: HomePage,
});

function HomePage() {
	const story = Route.useLoaderData();

	return (
		<main class="page-wrap px-4 pb-8 pt-14">
			<StoryRenderer blok={story().content as StoryblokBlock} site="home" />
		</main>
	);
}
