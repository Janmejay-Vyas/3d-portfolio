import "./styles/ResearchOutputs.css";

const outputs = [
  {
    title: "Publications",
    description:
      "Under-review and in-preparation manuscripts from PhD and industry research.",
    status: "Links coming soon",
  },
  {
    title: "Posters",
    description:
      "Conference and internal research visuals for HyperFlow and related protein modeling work.",
    status: "Artifacts coming soon",
  },
  {
    title: "Code Repositories",
    description:
      "Research code, benchmarks, and reproducible project pages for selected work.",
    status: "Release in progress",
  },
  {
    title: "Talks & Updates",
    description:
      "Short presentations, project notes, and public-facing summaries of current research.",
    status: "Publishing soon",
  },
];

const ResearchOutputs = () => {
  return (
    <section className="outputs-section section-container" id="outputs">
      <div className="outputs-header">
        <h2>
          Research <span>Outputs</span>
        </h2>
        <p>
          The public artifact layer is being built out now. This section is
          intentionally in place so papers, posters, code, and talks can be
          added without changing the site structure again.
        </p>
      </div>
      <div className="outputs-grid">
        {outputs.map((output) => (
          <article className="output-card" key={output.title}>
            <h3>{output.title}</h3>
            <p>{output.description}</p>
            <span>{output.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ResearchOutputs;
