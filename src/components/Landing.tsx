import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const identityPhrases = [
  ["PhD", "Student"],
  ["ML", "Researcher"],
  ["Research", "Scientist"],
  ["Model", "Builder"],
  ["Problem", "Solver"],
];

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <h1>
            <span className="landing-name-accent">JANMEJAY</span>
            <br />
            <span>VYAS</span>
          </h1>
          <p className="landing-tagline">
            AI researcher hanging out where machine learning meets biology. I
            like digging into complex data and finding patterns that make sense
            of it all. Big fan of turning chaos into clarity. Always curious,
            always coding.
          </p>
        </div>
        <div className="landing-info">
          <h3>Who am I</h3>
          <h2 className="landing-info-h2">
            {identityPhrases.map(([topWord], index) => (
              <div
                className={index === 0 ? "landing-h2-1" : "landing-h2-alt"}
                data-identity-top
                key={topWord}
              >
                {topWord}
              </div>
            ))}
          </h2>
          <h2>
            {identityPhrases.map(([, bottomWord], index) => (
              <div
                className={index === 0 ? "landing-h2-info" : "landing-h2-alt"}
                data-identity-bottom
                key={bottomWord}
              >
                {bottomWord}
              </div>
            ))}
          </h2>
        </div>
      </div>
      {children}
    </div>
  );
};

export default Landing;
