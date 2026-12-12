import { createFileRoute } from "@tanstack/solid-router";
import { getStoryBySlug } from "../lib/cms/functions";
import { StoryRenderer } from "../components/content/StoryRenderer";
import type { StoryblokBlock } from "../components/content/types";

export const Route = createFileRoute("/$slug")({
	loader: ({ params }) =>
		getStoryBySlug({
			data: { slug: params.slug },
		}),
	component: DynamicPage,
});

function DynamicPage() {
	const story = Route.useLoaderData();
	const params = Route.useParams();

	return (
		<main class="page-wrap px-4 pb-8 pt-14">
			<StoryRenderer blok={story().content as StoryblokBlock} site={params().slug} />
		</main>
	);
}
