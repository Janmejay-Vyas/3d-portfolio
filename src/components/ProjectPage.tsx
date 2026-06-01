import { Link, useParams } from "react-router-dom";
import { MdArrowBack } from "react-icons/md";
import { Project, projects } from "./projects";
import "./styles/ProjectPage.css";

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  return (
    <div className="project-page">
      <Link to="/" className="project-back" data-cursor="disable">
        <MdArrowBack />
        <span>Back to portfolio</span>
      </Link>
      <div className="project-page-inner">
        {project?.detail ? (
          <ProjectDetailView project={project} />
        ) : (
          <SimpleProjectView title={project ? project.title : "Project not found"} />
        )}
      </div>
    </div>
  );
};

const SimpleProjectView = ({ title }: { title: string }) => (
  <>
    <h1 className="project-page-title">{title}</h1>
    <p className="project-page-status">Work in progress — check back later.</p>
  </>
);

const ProjectDetailView = ({ project }: { project: Project }) => {
  const detail = project.detail!;
  return (
    <article className="project-detail">
      <header className="project-detail-header">
        <h1 className="project-detail-title">{project.title}</h1>
        <p className="project-detail-oneliner">{detail.oneLiner}</p>
        <ul className="project-detail-meta">
          {detail.meta.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      </header>

      <ProjectSection label="The problem">
        <p>{detail.problem}</p>
      </ProjectSection>

      <ProjectSection label="The approach">
        <p>{detail.approach}</p>
      </ProjectSection>

      <ProjectSection label="Results">
        <p>{detail.results}</p>
      </ProjectSection>

      <ProjectSection label="Tech / skills">
        <div className="project-detail-skills">
          {detail.skills.map((s) => (
            <span key={s} className="project-skill-tag">
              {s}
            </span>
          ))}
        </div>
      </ProjectSection>

      {detail.status && (
        <p className="project-detail-status">{detail.status}</p>
      )}
    </article>
  );
};

const ProjectSection = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <section className="project-section">
    <h2 className="project-section-label">{label}</h2>
    {children}
  </section>
);

export default ProjectPage;
