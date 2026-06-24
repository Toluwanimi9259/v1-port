import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

const VideoPinSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    if (!isMobile) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "-15% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      tl.to(".video-box", {
        clipPath: "circle(100% at 50% 50%)",
        ease: "power1.inOut",
      })
      .to(".youtube-text-container", {
        opacity: 1,
        y: 0,
        ease: "power2.out",
        duration: 0.5,
      }, "-=0.3");
    }
  });

  return (
    <section className="vd-pin-section">
      <div
        style={{
          clipPath: isMobile
            ? "circle(100% at 50% 50%)"
            : "circle(6% at 50% 50%)",
        }}
        className="size-full video-box"
      >
        <video src="/videos/pin-video.mp4" playsInline muted loop autoPlay />

        <div className="abs-center md:scale-100 scale-200">
          <img src="/images/circle-text.svg" alt="" className="spin-circle" />
          <div className="play-btn">
            <img
              src="/images/play.svg"
              alt=""
              className="size-[3vw] ml-[.5vw]"
            />
          </div>
        </div>

        <div 
          className={`absolute bottom-[20%] left-0 w-full flex justify-center items-center z-20 pointer-events-none youtube-text-container transition-opacity ${
            isMobile ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-white font-sans text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-center drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)] px-5">
            I also create content on <span className="text-red-500 hover:text-red-400 transition-colors pointer-events-auto cursor-pointer"><a href="https://youtube.com/@techafreshh" target="_blank" rel="noopener noreferrer">YouTube</a></span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default VideoPinSection;
