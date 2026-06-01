import { useEffect } from "react";
import { MdMailOutline } from "react-icons/md";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { SiGooglescholar } from "react-icons/si";
import { TbNotes } from "react-icons/tb";
import HoverLinks from "./HoverLinks";
import "./styles/SocialIcons.css";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement | null;

    if (!social) return;

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      updatePosition();

      return () => {
        elem.removeEventListener("mousemove", onMouseMove);
      };
    });
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href="mailto:vyas.ja@northeastern.edu">
            <MdMailOutline />
          </a>
        </span>
        <span>
          <a
            href="https://github.com/Janmejay-Vyas"
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/janmejay-vyas-9a19a4215/"
            target="_blank"
            rel="noreferrer"
          >
            <FiLinkedin />
          </a>
        </span>
        <span>
          <a
            href="https://scholar.google.com/citations?user=8OHlyLgAAAAJ&hl=en"
            target="_blank"
            rel="noreferrer"
          >
            <SiGooglescholar />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href="/Janmejay_Vyas_Resume(Academic).pdf"
        target="_blank"
        rel="noreferrer"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
