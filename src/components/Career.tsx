import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Research <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>PhD Student</h4>
                <h5>Northeastern University</h5>
              </div>
              <h3>2025–Now</h3>
            </div>
            <p>
              Researching AI for protein dynamics, residue-level function
              prediction, and generative modeling of protein structures with an
              emphasis on interpretable scientific modeling.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lead AI Scientist</h4>
                <h5>Feromics Inc. · Cambridge</h5>
              </div>
              <h3>2025–Now</h3>
            </div>
            <p>
              Built the computational framework for a personalized
              immunotherapy startup, including transcriptomic pipelines,
              predictive signature discovery, and cloud-scale analysis
              infrastructure.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Science Co-op</h4>
                <h5>Parabilis Medicines · Cambridge</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed protein language, graph neural, and generative models
              for peptide prediction and structure generation, while supporting
              molecular dynamics workflows for discovery research.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
