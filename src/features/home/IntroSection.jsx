import PageButton from "../../components/ui/PageButton.jsx";
import { site } from "../../content/site.js";
import TypedName from "./TypedName.jsx";
import Terminal from "./Terminal.jsx";

const IntroSection = ({ loading }) => {
  return (
    <section id="intro" className="intro">
      <div className="intro-layout">
        <header id="about" className="intro-copy">
          <h1 className="intro-title">
            <span className="intro-greeting">{site.intro.greeting}</span>{" "}
            <span className="intro-name">
              <TypedName loading={loading} name={site.intro.name} />
            </span>
          </h1>

          <div className="intro-about">
            <p className="intro-role">{site.intro.role}</p>
            <PageButton
              className="intro-cta"
              text={site.intro.button}
              to={site.intro.buttonTo}
            />
          </div>
        </header>

        <div className="intro-terminal">
          <Terminal />
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
