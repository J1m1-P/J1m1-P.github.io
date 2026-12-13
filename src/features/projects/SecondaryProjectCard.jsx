import { ProjectMetrics } from "./ProjectMetrics.jsx";
import useScrollReveal from "../../hooks/useScrollReveal.js";
import ProjectGalleryButton from "./ProjectGalleryButton.jsx";
import ProjectImageLightbox from "./ProjectImageLightbox.jsx";
import ProjectStatus from "./ProjectStatus.jsx";

const getDetailsSummary = ({ summary, compactSummary, subprojects }) => (
  subprojects?.length || !compactSummary || summary === compactSummary ? null : summary
);

const ExternalIcon = ({ type }) => {
  if (type === "github") {
    return <img src="/images/icons/technologies/github.svg" alt="" />;
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M14 5h5v5M19 5l-9 9M19 14v5H5V5h5" />
    </svg>
  );
};

const CompactLinks = ({ project }) => {
  const links = [
    project.githubVisible === false ? null : project.github && {
      href: project.github,
      label: "GitHub",
      type: "github",
    },
    project.website && { href: project.website, label: "Website", type: "website" },
    project.news && { href: project.news, label: "News", type: "website" },
  ].filter(Boolean);

  if (links.length === 0 && !project.privateSource && !project.projectType && !project.extraPic?.length) return null;

  return (
    <div className="secondary-project-links" aria-label={`${project.title} links`}>
      {links.map(({ href, label, type }) => (
        <a
          href={href}
          key={`${label}-${href}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} ${label}`}
        >
          <ExternalIcon type={type} />
          <span>{label}</span>
        </a>
      ))}
      <ProjectGalleryButton extraPic={project.extraPic} title={project.title} compact />
      {project.privateSource && (
        <span className="secondary-project-source-note" title="Source repository is private">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="5" y="10" width="14" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          <span>{project.projectType ? `${project.projectType} · Source Private` : "Source · Private"}</span>
        </span>
      )}
      {project.projectType && !project.privateSource && (
        <span className="secondary-project-source-note">{project.projectType}</span>
      )}
    </div>
  );
};

const SecondaryProjectCard = ({
  project,
  revealIndex = 0,
  earlyReveal = false,
  isExpanded,
  onToggle,
  detailsId,
}) => {
  const { elementRef: cardRef, isVisible } = useScrollReveal(
    earlyReveal
      ? { rootMargin: "0px 0px 5%", threshold: 0.05 }
      : { rootMargin: "0px 0px -6%", threshold: 0.12 },
  );
  const hasDetails = Boolean(project.subprojects?.length || getDetailsSummary(project));

  return (
    <article
      id={project.id}
      tabIndex={-1}
      ref={cardRef}
      className={`secondary-project-card${isVisible ? " is-visible" : ""}${isExpanded ? " is-expanded" : ""}`}
      style={{ "--reveal-delay": `${Math.min(revealIndex, 3) * 90}ms` }}
    >
      <div className={`secondary-project-compact${project.image ? "" : " secondary-project-compact--no-image"}`}>
        {project.image && (
          <ProjectImageLightbox
            src={project.image}
            alt={project.imageAlt ?? project.title}
            triggerClassName="secondary-project-image"
            loading="lazy"
          />
        )}

        <div className="secondary-project-content">
          <div className="project-card-main">
            <ProjectStatus status={project.status} indicatorOnly />
            <div className="secondary-project-heading">
              <h3 className="secondary-project-title">{project.title}</h3>
            </div>
            <p className="secondary-project-summary">
              {project.compactSummary ?? project.summary}
            </p>
            <ProjectMetrics metrics={project.metrics} label="Project results" />
          </div>
          {project.skills?.length > 0 && (
            <div className="secondary-project-tags" aria-label="Skills and technologies">
              {project.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          )}

          <div className="secondary-project-actions project-card-actions">
            <CompactLinks project={project} />
            {hasDetails && (
              <button
                className="secondary-project-toggle"
                type="button"
                aria-expanded={isExpanded}
                aria-controls={detailsId}
                onClick={onToggle}
              >
                <span>{isExpanded ? "Hide Information" : "More Information"}</span>
                <span className="secondary-project-chevron" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export const SecondaryProjectDetails = ({ project, detailsId, isExpanded, anchor }) => {
  const sections = project.subprojects ?? [];
  const summary = getDetailsSummary(project);
  if (!sections.length && !summary) return null;

  return (
    <div
      id={detailsId}
      className={`secondary-project-details secondary-project-details--anchor-${anchor}${isExpanded ? " is-expanded" : ""}`}
      aria-hidden={!isExpanded}
      inert={!isExpanded}
    >
      <div className="secondary-project-details-inner">
        <div className="secondary-project-details-surface">
          {summary && <p>{summary}</p>}
          {sections.length > 0 && (
            <div
              className="secondary-project-sections"
              style={{ "--section-columns": Math.min(sections.length, 3) }}
            >
              {sections.map((section) => (
                <section key={section.title} className="secondary-project-section">
                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                  {section.extraPic?.length > 0 && (
                    <div className="subproject-actions">
                      <ProjectGalleryButton extraPic={section.extraPic} title={section.title} compact />
                    </div>
                  )}
                  {section.images?.length > 0 && (
                    <div className="secondary-project-detail-images">
                      {section.images.map(({ src, alt }) => (
                        <ProjectImageLightbox
                          key={src}
                          src={src}
                          alt={alt ?? section.title}
                          triggerClassName="secondary-project-detail-image-trigger"
                          imageClassName="secondary-project-detail-image"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SecondaryProjectCard;
