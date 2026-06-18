import { useMediaQuery } from "react-responsive";
import { socialLinks } from "../constants";

const FooterSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  return (
    <section className="footer-section">
      <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      />

      <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
        <div className="overflow-hidden z-10">
          <h1 className="general-title text-center text-milk py-5 font-sans">
            #ScaleIntelligently
          </h1>
        </div>

        {isMobile ? (
          <img
            src="/images/footer-drink.png"
            className="absolute top-0 object-contain opacity-20 pointer-events-none"
            alt=""
          />
        ) : (
          <video
            src="/videos/splash.mp4"
            autoPlay
            playsInline
            muted
            loop
            className="absolute top-0 object-contain mix-blend-lighten opacity-10 pointer-events-none"
          />
        )}

        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn group hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all text-white font-sans text-xs uppercase tracking-widest font-bold px-6 py-3 border border-neutral-800 rounded-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="mt-40 md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium relative z-10">
          <div className="flex items-start md:gap-16 gap-8 text-sm">
            <div>
              <p className="text-white font-sans font-bold uppercase tracking-wider mb-3">Capabilities</p>
              <p className="text-neutral-450 hover:text-neutral-300 mb-1.5 transition-colors">n8n Workflows</p>
              <p className="text-neutral-450 hover:text-neutral-300 mb-1.5 transition-colors">Agentic AI Integrations</p>
              <p className="text-neutral-450 hover:text-neutral-300 mb-1.5 transition-colors">Web Scraping</p>
              <p className="text-neutral-450 hover:text-neutral-300 transition-colors">Custom REST APIs</p>
            </div>
            <div>
              <p className="text-white font-sans font-bold uppercase tracking-wider mb-3">Office</p>
              <p className="text-neutral-450 mb-1.5">Remote / Global</p>
              <p className="text-neutral-450 mb-1.5">GMT+1 timezone</p>
              <a href="https://cal.com/issac-leigh/30min" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline block font-semibold">Book consult call</a>
            </div>
          </div>

          <div className="md:max-w-lg w-full">
            <p className="text-sm font-sans tracking-wide text-neutral-300 mb-4 uppercase">
              Start an Automation Project
            </p>
            <p className="text-xs text-neutral-400 font-paragraph leading-relaxed mb-6">
              Have a process that needs optimization? Let's discuss how we can build an autonomous workflow system for your business.
            </p>
            <form 
              action="mailto:issacleigh19@gmail.com" 
              method="post" 
              encType="text/plain"
              className="flex justify-between items-center border-b border-neutral-800 pb-3"
            >
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full bg-transparent border-0 text-white placeholder:text-neutral-600 focus:outline-none py-2 font-paragraph text-base placeholder:font-normal placeholder:tracking-normal"
              />
              <button type="submit" className="p-2 hover:bg-neutral-800 rounded-full cursor-pointer transition-colors">
                <img src="/images/arrow.svg" alt="arrow" className="w-5 h-5 invert" />
              </button>
            </form>
          </div>
        </div>

        <div className="copyright-box border-t border-neutral-900 mt-20 pt-8 relative z-10">
          <p className="text-xs text-neutral-500">Copyright © 2026 Isaac Leigh. All Rights Reserved.</p>
          <div className="flex items-center gap-7 text-xs text-neutral-500">
            <p>BPA Specialist & AI Automation Engineer</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
