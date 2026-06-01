import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    const containers = containerRef.current;
    const listeners = new Map<HTMLDivElement, () => void>();

    if (ScrollTrigger.isTouch) {
      containers.forEach((container) => {
        if (container) {
          const listener = () => handleClick(container);
          container.classList.remove("what-noTouch");
          container.addEventListener("click", listener);
          listeners.set(container, listener);
        }
      });
    }

    return () => {
      listeners.forEach((listener, container) => {
        container.removeEventListener("click", listener);
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          <span className="research-title-accent">RESEARCH</span>
          <div>FOCUS</div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in what-box-in-research">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>PROTEIN DYNAMICS</h3>
              <h4>Generative models for conformational landscapes</h4>
              <p>
                I design architectures that move beyond static structure and
                model how proteins explore functionally relevant states across
                their conformational space.
              </p>
              <h5>Methods</h5>
              <div className="what-content-flex">
                <div className="what-tags">Hypergraphs</div>
                <div className="what-tags">VAEs</div>
                <div className="what-tags">Flow matching</div>
                <div className="what-tags">Diffusion models</div>
                <div className="what-tags">Structural evaluation</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>FUNCTION PREDICTION</h3>
              <h4>Residue-level modeling from sequence and structure</h4>
              <p>
                I build predictive models that combine representation learning
                with carefully constructed biological benchmarks to study
                functional sites and generalization.
              </p>
              <h5>Methods</h5>
              <div className="what-content-flex">
                <div className="what-tags">ProtT5</div>
                <div className="what-tags">MLPs</div>
                <div className="what-tags">XGBoost</div>
                <div className="what-tags">Cross-validation</div>
                <div className="what-tags">AUC analysis</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 2)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>SCIENTIFIC ML SYSTEMS</h3>
              <h4>Pipelines, infrastructure, and production-ready analysis</h4>
              <p>
                I pair research with implementation by building automated data
                pipelines, cloud workflows, and scalable infrastructure for
                biological ML and transcriptomic analysis.
              </p>
              <h5>Tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python</div>
                <div className="what-tags">PyTorch</div>
                <div className="what-tags">AWS</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">HPC</div>
                <div className="what-tags">RNA-seq pipelines</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");

  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
