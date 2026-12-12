import { apiPlugin, storyblokInit } from "@storyblok/js";

export function getStoryblokApi() {
	const accessToken = process.env.STORYBLOK_ACCESS_TOKEN;

	if (!accessToken) {
		throw new Error("Missing STORYBLOK_ACCESS_TOKEN environment variable");
	}

	const { storyblokApi } = storyblokInit({
		accessToken,
		use: [apiPlugin],
		bridge: false,
		apiOptions: {
			region: "eu",
		},
	});

	if (!storyblokApi) {
		throw new Error("Failed to initialise the Storyblok API");
	}

	return storyblokApi;
}
