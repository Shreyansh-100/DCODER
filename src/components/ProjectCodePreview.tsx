// Code-window composition adapted from the user-supplied Aura 06F7A reference.
export function ProjectCodePreview({ title }: { title: string }) {
  return (
    <span className="project-code-window mono" aria-hidden="true">
      <span className="project-code-toolbar">
        <span className="project-code-dots">
          <i />
          <i />
          <i />
        </span>
        <span>index.html</span>
      </span>
      <span className="project-code-source">
        <span className="code-comment">{"<!doctype html>"}</span>
        {"\n"}
        <span className="code-tag">{'<html lang="en">'}</span>
        {"\n"}
        {"  "}
        <span className="code-tag">{"<head>"}</span>
        {"\n"}
        {"    "}
        <span className="code-purple">{"<title>"}</span>
        {title}
        <span className="code-purple">{"</title>"}</span>
        {"\n"}
        {"  "}
        <span className="code-tag">{"</head>"}</span>
        {"\n"}
        {"  "}
        <span className="code-tag">{"<body>"}</span>
        {"\n"}
        {"    "}
        <span className="code-green">{"<script "}</span>
        <span className="code-attribute">src</span>={'"'}
        <span className="code-string">app.js</span>
        {'"'}
        <span className="code-green">{"></script>"}</span>
        {"\n"}
        {"  "}
        <span className="code-tag">{"</body>"}</span>
        {"\n"}
        <span className="code-tag">{"</html>"}</span>
      </span>
      <span className="project-code-status">
        <span>HTML</span>
        <span>UTF-8</span>
      </span>
    </span>
  );
}
