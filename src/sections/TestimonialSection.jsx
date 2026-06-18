import { useRef } from "react";
import { cards } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const TestimonialSection = () => {
  const vdRef = useRef([]);

  useGSAP(() => {
    gsap.set(".testimonials-section", {
      marginTop: "-140vh",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "top bottom",
        end: "200% top",
        scrub: true,
      },
    });

    tl.to(".testimonials-section .first-title", {
      xPercent: 70,
    })
      .to(
        ".testimonials-section .sec-title",
        {
          xPercent: 25,
        },
        "<"
      )
      .to(
        ".testimonials-section .third-title",
        {
          xPercent: -50,
        },
        "<"
      );

    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "10% top",
        end: "200% top",
        scrub: 1.5,
        pin: true,
      },
    });

    pinTl.from(".vd-card", {
      yPercent: 150,
      stagger: 0.2,
      ease: "power1.inOut",
    });
  });

  const handlePlay = (index) => {
    const video = vdRef.current[index];
    if (video) video.play();
  };

  const handlePause = (index) => {
    const video = vdRef.current[index];
    if (video) video.pause();
  };

  return (
    <section className="testimonials-section bg-[#050505]">
      <div className="absolute size-full flex flex-col items-center pt-[5vw] overflow-hidden select-none pointer-events-none opacity-20 z-0">
        <h1 className="text-white first-title font-sans">Proven</h1>
        <h1 className="text-light-brown sec-title font-sans">Work</h1>
        <h1 className="text-white third-title font-sans">Impact</h1>
      </div>

      <div className="pin-box z-10">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`vd-card ${card.translation || ""} ${card.rotation} group relative overflow-hidden h-[45vh] min-h-[350px] flex flex-col justify-between p-6 border border-neutral-800 bg-neutral-950/80 backdrop-blur-md transition-all duration-500 hover:scale-105 cursor-pointer shadow-2xl`}
            onMouseEnter={() => handlePlay(index)}
            onMouseLeave={() => handlePause(index)}
          >
            <video
              ref={(el) => (vdRef.current[index] = el)}
              src={card.src}
              playsInline
              muted
              loop
              className="absolute inset-0 size-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-0"
            />
            
            <div className="relative z-10 flex flex-col justify-between h-full text-white pointer-events-none select-none">
              {/* Header */}
              <div className="flex justify-between items-center">
                <span className={`text-[9px] font-extrabold tracking-widest uppercase px-2.5 py-1.5 rounded-full ${card.type === "experience" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "bg-purple-500/10 text-purple-400 border border-purple-500/20"}`}>
                  {card.type}
                </span>
                <span className="text-[10px] font-semibold text-neutral-450 tracking-wide">
                  {card.date}
                </span>
              </div>

              {/* Body */}
              <div className="my-4 flex-1 flex flex-col justify-center">
                {card.type === "testimonial" ? (
                  <p className="text-xs leading-relaxed italic text-neutral-300 font-paragraph">
                    {card.bullets[0]}
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {card.bullets.map((bullet, idx) => (
                      <li key={idx} className="text-[10px] leading-relaxed text-neutral-300 font-paragraph flex items-start gap-1">
                        <span className="text-cyan-400 mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Footer */}
              <div>
                <h3 className="text-sm font-extrabold uppercase font-sans tracking-tight leading-tight text-white group-hover:text-cyan-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-[10px] font-semibold text-neutral-400 mt-1 font-paragraph">
                  {card.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
