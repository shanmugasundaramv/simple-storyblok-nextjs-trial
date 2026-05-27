import StoryblokClient from "storyblok-js-client";

const accessToken = process.env.STORYBLOK_PREVIEW_TOKEN;

if (!accessToken) {
  console.warn(
    "STORYBLOK_PREVIEW_TOKEN is missing. Add it in your .env.local file."
  );
}

const storyblokApi = new StoryblokClient({
  accessToken,
  cache: { clear: "auto", type: "memory" },
});

export async function getStoryBySlug(slug) {
  try {
    const response = await storyblokApi.get(`cdn/stories/${slug}`, {
      version: "draft",
    });

    return response.data.story;
  } catch (error) {
    return null;
  }
}
