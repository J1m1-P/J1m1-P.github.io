import { Fragment, useState } from "react";
import HighlightedText from "../components/ui/HighlightedText.jsx";
import PageButton from "../components/ui/PageButton.jsx";
import FeaturedProjectCarousel from "../features/projects/FeaturedProjectCarousel.jsx";
import SecondaryProjectCard, {
  SecondaryProjectDetails,
} from "../features/projects/SecondaryProjectCard.jsx";
import { projects } from "../content/projects.js";
import { site } from "../content/site.js";

const ProjectsPage = () => {
  const [expandedProjectId, setExpandedProjectId] = useState(null);
  const featuredProjects = projects.filter(({ tier }) => tier === "featured");
  const secondaryProjects = projects.filter(({ tier }) => tier === "secondary");
  const secondaryProjectRows = [];

  for (let index = 0; index < secondaryProjects.length; index += 2) {
    secondaryProjectRows.push(secondaryProjects.slice(index, index + 2));
  }

  const navigateToProject = (projectId) => {
    setExpandedProjectId(projectId);

    requestAnimationFrame(() => {
      const target = document.getElementById(projectId);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "start" });
    });
  };

  return (
    <section className="projects-page padding-x-lg">
      <header className="page-heading">
        <p className="eyebrow">{site.projects.pageEyebrow}</p>
        <h1>{site.projects.pageTitle}</h1>
        <p>
          <HighlightedText text={site.projects.pageDescription} phrases={site.projects.highlights} />
        </p>
        <PageButton
          className="projects-experience-button"
          text="View My Experience"
          to="/experience"
        />
      </header>

      <FeaturedProjectCarousel
        projects={featuredProjects}
        onProjectNavigate={navigateToProject}
      />

      {secondaryProjects.length > 0 && (
        <section className="more-projects" aria-labelledby="more-projects-title">
          <div className="projects-section-heading">
            <p className="eyebrow">Additional work</p>
            <h2 id="more-projects-title">More Projects</h2>
          </div>
          <div className="secondary-projects-grid">
            {secondaryProjectRows.map((row, rowIndex) => (
              <div className="secondary-project-row" key={row[0].id}>
                {row.map((project, columnIndex) => {
                  const detailsId = `${project.id}-details`;
                  const isExpanded = expandedProjectId === project.id;
                  return (
                    <Fragment key={project.id}>
                      <SecondaryProjectCard
                        project={project}
                        revealIndex={(rowIndex * 2) + columnIndex}
                        earlyReveal={rowIndex > 0}
                        isExpanded={isExpanded}
                        detailsId={detailsId}
                        onToggle={() => setExpandedProjectId((currentId) => (
                          currentId === project.id ? null : project.id
                        ))}
                      />
                      <SecondaryProjectDetails
                        project={project}
                        detailsId={detailsId}
                        isExpanded={isExpanded}
                        anchor={columnIndex === 0 ? "left" : "right"}
                      />
                    </Fragment>
                  );
                })}
              </div>
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export default ProjectsPage;
