export default function PageBlock({ blok }) {
  return (
    <article>
      <h1>{blok?.title || "Untitled page"}</h1>
      <p>{blok?.description || "No description yet."}</p>
    </article>
  );
}
