import { getStoryblokApi } from "./client.server";

export async function getStory(slug: string) {
	const storyblokApi = getStoryblokApi();

	const { data } = await storyblokApi.get(`cdn/stories/${slug}`, {
		version: "draft",
	});

	return data.story;
}

export async function getStories(contentType?: string) {
	const storyblokApi = getStoryblokApi();

	const { data } = await storyblokApi.get("cdn/stories", {
		version: "draft",
		...(contentType ? { content_type: contentType } : {}),
	});

	return data.stories;
}
