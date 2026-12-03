import { toolIcons } from "../data/site";

export default function ToolStrip() {
  return (
    <ul className="lp-tools-grid">
      {toolIcons.map((tool) => (
        <li key={tool.name} className="lp-tool">
          {"colored" in tool && tool.colored ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={tool.src} alt="" width={26} height={26} />
          ) : (
            <span
              className="lp-tool-icon"
              style={{
                backgroundColor: tool.color,
                WebkitMaskImage: `url(${tool.src})`,
                maskImage: `url(${tool.src})`,
              }}
              aria-hidden
            />
          )}
          <span>{tool.name}</span>
        </li>
      ))}
    </ul>
  );
}
