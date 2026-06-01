import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  var landingText = new SplitText(
    [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
    {
      type: "chars,lines",
      linesClass: "split-line",
    }
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  const TextProps = { type: "chars,lines", linesClass: "split-h2" };
  const topWords = gsap.utils.toArray<HTMLElement>("[data-identity-top]");
  const bottomWords = gsap.utils.toArray<HTMLElement>("[data-identity-bottom]");

  const topSplits = topWords.map((el) => new SplitText(el, TextProps));
  const bottomSplits = bottomWords.map((el) => new SplitText(el, TextProps));

  topSplits
    .slice(1)
    .forEach((s) => gsap.set(s.chars, { opacity: 0, y: 80 }));
  bottomSplits
    .slice(1)
    .forEach((s) => gsap.set(s.chars, { opacity: 0, y: 80 }));

  if (topSplits[0] && bottomSplits[0]) {
    gsap.fromTo(
      [...topSplits[0].chars, ...bottomSplits[0].chars],
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        duration: 1.2,
        filter: "blur(0px)",
        ease: "power3.inOut",
        y: 0,
        stagger: 0.025,
        delay: 0.3,
      }
    );
  }

  gsap.fromTo(
    ".landing-info-h2",
    { y: 30 },
    {
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  LoopIdentityWords(topSplits, bottomSplits);
}

function LoopIdentityWords(
  topSplits: SplitText[],
  bottomSplits: SplitText[]
) {
  if (topSplits.length < 2 || bottomSplits.length < 2) return;

  const timeline = gsap.timeline({ repeat: -1 });
  const holdDuration = 2.2;
  const transitionDuration = 1.0;
  const stagger = 0.05;
  const distance = 80;

  topSplits.forEach((topSplit, index) => {
    const bottomSplit = bottomSplits[index];
    const nextIndex = (index + 1) % topSplits.length;
    const nextTopChars = topSplits[nextIndex].chars;
    const nextBottomChars = bottomSplits[nextIndex].chars;

    timeline
      .to(
        topSplit.chars,
        {
          y: -distance,
          opacity: 0,
          duration: transitionDuration,
          ease: "power3.inOut",
          stagger,
        },
        `+=${holdDuration}`
      )
      .to(
        bottomSplit.chars,
        {
          y: -distance,
          opacity: 0,
          duration: transitionDuration,
          ease: "power3.inOut",
          stagger,
        },
        "<"
      )
      .fromTo(
        nextTopChars,
        { y: distance, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: transitionDuration,
          ease: "power3.inOut",
          stagger,
          immediateRender: false,
        },
        "<"
      )
      .fromTo(
        nextBottomChars,
        { y: distance, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: transitionDuration,
          ease: "power3.inOut",
          stagger,
          immediateRender: false,
        },
        "<"
      );
  });
}
