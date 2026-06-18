import { useGSAP } from "@gsap/react";
import { flavorlists } from "../constants";
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const FlavorSlider = ({ onProjectSelect }) => {
  const sliderRef = useRef();

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  useGSAP(() => {
    const scrollAmount = sliderRef.current.scrollWidth - window.innerWidth;

    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "2% top",
          end: `+=${scrollAmount + 1500}px`,
          scrub: true,
          pin: true,
        },
      });

      tl.to(".flavor-section", {
        x: `-${scrollAmount + 1500}px`,
        ease: "power1.inOut",
      });
    }

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        scrub: true,
      },
    });

    titleTl
      .to(".first-text-split", {
        xPercent: -30,
        ease: "power1.inOut",
      })
      .to(
        ".flavor-text-scroll",
        {
          xPercent: -22,
          ease: "power1.inOut",
        },
        "<"
      )
      .to(
        ".second-text-split",
        {
          xPercent: -10,
          ease: "power1.inOut",
        },
        "<"
      );
  });

  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors">
        {flavorlists.map((project, index) => (
          <div
            key={project.title}
            className={`relative z-30 lg:w-[45vw] w-96 lg:h-[60vh] md:w-[85vw] md:h-[42vh] h-80 flex-none flex flex-col justify-between p-8 rounded-3xl border border-neutral-800 bg-[#0d0d0d]/90 backdrop-blur-md shadow-2xl hover:border-cyan-500/50 transition-all duration-300 overflow-hidden group select-none ${project.rotation}`}
          >
            {/* Background Gradient Glow */}
            <div className="absolute -right-20 -top-20 w-60 h-60 rounded-full bg-cyan-500/5 blur-3xl group-hover:bg-cyan-500/10 transition-colors duration-300" />
            
            {/* Card Header Info */}
            <div className="relative z-10 flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 font-sans bg-cyan-500/10 px-3.5 py-1.5 rounded-full border border-cyan-500/20">
                {project.industry}
              </span>
              <span className="text-3xl font-extrabold text-neutral-800 font-sans group-hover:text-cyan-500/10 transition-colors">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Main content area */}
            <div className="relative z-10 my-4 flex-1 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight uppercase font-sans mb-3 group-hover:text-cyan-400 transition-colors leading-tight">
                {project.title}
              </h2>
              <p className="text-neutral-400 font-paragraph text-sm leading-relaxed max-w-md">
                {project.description}
              </p>
            </div>

            {/* Tags */}
            <div className="relative z-10 flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span key={tag} className="text-[10px] uppercase font-sans font-medium bg-neutral-900 border border-neutral-800 text-neutral-400 px-2.5 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>

            {/* Call To Action */}
            <button
              onClick={() => onProjectSelect(project)}
              className="relative z-10 self-start text-[10px] font-bold uppercase tracking-widest text-white hover:text-cyan-400 flex items-center gap-2 border border-neutral-800 group-hover:border-cyan-500/30 rounded-full px-5 py-2.5 bg-neutral-950/80 hover:bg-neutral-900 transition-all cursor-pointer"
            >
              <span>Explore Case Study</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlavorSlider;
