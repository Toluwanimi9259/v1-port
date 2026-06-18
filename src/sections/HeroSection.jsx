import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useMediaQuery } from "react-responsive";

const HeroSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  useGSAP(() => {
    const titleSplit = SplitText.create(".hero-title", {
      type: "chars",
    });

    const tl = gsap.timeline({
      delay: 1,
    });

    tl.to(".hero-content", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
    })
      .to(
        ".hero-text-scroll",
        {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "circ.out",
        },
        "-=0.5"
      )
      .from(
        titleSplit.chars,
        {
          yPercent: 200,
          stagger: 0.02,
          ease: "power2.out",
        },
        "-=0.5"
      );

    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-container",
        start: "1% top",
        end: "bottom top",
        scrub: true,
      },
    });
    heroTl.to(".hero-container", {
      rotate: 7,
      scale: 0.9,
      yPercent: 30,
      ease: "power1.inOut",
    });
  });

  const handleScrollToProjects = () => {
    const element = document.querySelector(".flavor-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-main-bg">
      <div className="hero-container">
        <img
          src="/images/hero_tech_bg.png"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          alt="technology background"
        />
        {isTablet && (
          <img
            src="https://res.cloudinary.com/dm6lvlhg3/image/upload/v1763675478/IMG_20251025_155001_j3xlym.jpg"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 w-44 h-44 md:w-56 md:h-56 object-cover rounded-full border-4 border-cyan-500/20 opacity-80 shadow-2xl"
            alt="Isaac Leigh profile"
          />
        )}
        <div className="hero-content opacity-0">
          <div className="overflow-hidden">
            <h1 className="hero-title">Isaac Leigh</h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>AI 'n Shii</h1>
            </div>
          </div>

          <h2>
            I design and build autonomous AI workflows, data scraping pipelines, and custom API integrations to eliminate manual overhead and scale business operations.
          </h2>

          <button
            onClick={handleScrollToProjects}
            className="hero-button border-0 hover:bg-[#d99748] hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-cyan-500/20"
          >
            View Case Studies
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
