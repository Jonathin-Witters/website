import { createServerFn } from "@tanstack/solid-start";
import { getStory } from "./queries.server";

export const getHomeStory = createServerFn({
	method: "GET",
}).handler(async () => {
	return getStory("home");
});

export const getStoryBySlug = createServerFn({
	method: "GET",
})
	.validator((data: { slug: string }) => data)
	.handler(async ({ data }) => {
		return getStory(data.slug);
	});
