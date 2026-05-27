import { notFound } from "next/navigation";
import PageBlock from "../../components/PageBlock";
import { getStoryBySlug } from "../../lib/storyblok";

export default async function SlugPage({ params }) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  return <PageBlock blok={story.content} />;
}
