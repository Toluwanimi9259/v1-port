import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

const MessageSection = () => {
  useGSAP(() => {
    const firstTextSplit = SplitText.create(".message-content .first-title", {
      type: "words",
    });
    const secondTextSplit = SplitText.create(".message-content .second-title", {
      type: "words",
    });

    const scrollWordsTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".message-content",
        start: "top 40%",
        end: "top top",
        scrub: 1.5,
      },
    });

    scrollWordsTl
      .to(firstTextSplit.words, {
        stagger: 0.1,
        color: "#faeade",
        ease: "power1.inOut",
      })
      .to(".msg-text-scroll", {
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(
        secondTextSplit.words,
        {
          stagger: 0.1,
          color: "#faeade",
          ease: "power1.inOut",
        },
        "+=0.2"
      );
  });

  return (
    <section className="message-content">
      <div className="msg-wrapper text-milk">
        <div className="overflow-hidden">
          <h1 className="first-title uppercase">Transforming raw operations</h1>
        </div>

        <div
          style={{
            clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
          }}
          className="msg-text-scroll"
        >
          <div className="bg-milk py-5 2xl:px-5 px-3">
            <h2 className="text-[#7f3b2d]">SAVE 95% TIME</h2>
          </div>
        </div>

        <div className="overflow-hidden">
          <h1 className="second-title uppercase">into autonomous workflows & A.I applications.</h1>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;
