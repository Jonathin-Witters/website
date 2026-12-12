import { getStory } from "./queries.server";

async function testStoryblokConnection() {
	try {
		const story = await getStory("home");

		console.log("Storyblok connection successful!");
		console.log("Story name:", story.name);
		console.log("Story content:");
		console.log(JSON.stringify(story.content, null, 2));
	} catch (error) {
		console.error("Storyblok connection failed:", error);
		process.exitCode = 1;
	}
}

testStoryblokConnection();
