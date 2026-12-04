import { blogCoverModel } from "../lib/blogCover";
import type { BlogPost } from "../data/posts";

export default function TitleCover({
  post,
  size = "card",
}: {
  post: BlogPost;
  size?: "card" | "hero";
}) {
  const model = blogCoverModel(post);
  return (
    <div
      className={`title-cover title-cover-${size}`}
      style={{ background: model.background }}
      role="img"
      aria-label={model.kicker ? `${model.title}. ${model.kicker}` : model.title}
    >
      {model.kicker ? <p className="title-cover-kicker">{model.kicker}</p> : null}
      <p className="title-cover-title">{model.title}</p>
      <p className="title-cover-mark">{model.wordmark}</p>
    </div>
  );
}
