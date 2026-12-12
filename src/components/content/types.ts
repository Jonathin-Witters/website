export interface StoryblokBlock {
	_uid: string;
	component: string;

	headline?: string;
	name?: string;

	body?: StoryblokBlock[];
	columns?: StoryblokBlock[];

	[key: string]: unknown;
}
