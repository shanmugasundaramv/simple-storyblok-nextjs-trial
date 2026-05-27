import PageBlock from "../components/PageBlock";
import { getStoryBySlug } from "../lib/storyblok";

export default async function HomePage() {
  const story = await getStoryBySlug("home");

  if (!story) {
    return (
      <section>
        <h1>Home story not found</h1>
        <p>Create a Storyblok story with slug: home</p>
      </section>
    );
  }

  return <PageBlock blok={story.content} />;
}
