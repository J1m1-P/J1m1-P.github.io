import { useLocation } from "react-router-dom";
import motifs from "./motifs.svg?no-inline";
import "./desk-mat.css";

const Motif = ({ name, ...position }) => (
  <use href={`${motifs}#${name}`} {...position} />
);

const DeskMat = () => {
  const { pathname } = useLocation();
  const route = pathname.toLowerCase().replace(/\/+$/, "");
  const home = route === "";
  const dense = route === "/projects" || route === "/experience";
  const intensity = home ? "hero" : dense ? "quiet" : "standard";

  return (
    <div className={`desk-mat desk-mat--${intensity}`} aria-hidden="true">
      <svg width="100%" height="100%" fill="none" stroke="#acd3ee">
        {home ? (
          <>
            <Motif name="reference" className="mat-reference" />
            <Motif name="board" className="mat-board" x="100%" />
            <Motif name="spi" className="mat-spi" y="100%" />
            <Motif name="states" className="mat-states" x="50%" y="100%" transform="translate(0 -81)" />
            <Motif name="angles" className="mat-mobile" x="100%" y="150" />
            <text className="mat-mobile" x="28" y="100%" dy="-25" stroke="none" fill="#e3edf4">J1M1_REV_01</text>
          </>
        ) : (
          <>
            <Motif name="bus" className="mat-bus" x="100%" y="36" />
            {route === "/personal" ? (
              <Motif name="states" className="mat-gallery" x="100%" y="100" transform="translate(-280)" />
            ) : !dense && (
              <Motif name="frame" className="mat-frame" x="100%" y="112" />
            )}
          </>
        )}
        <Motif name="stamp" className="mat-stamp" x="100%" y="100%" />
      </svg>
    </div>
  );
};

export default DeskMat;
