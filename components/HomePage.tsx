import React from 'react';

const HomePage: React.FC = () => {
  return (
    <section className="flex items-center justify-center min-h-[calc(100vh-8rem)] text-center">
      <div className="max-w-3xl animate-fade-in-up">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
          Automating Complexity,
          <br />
          <span className="text-cyan-400">Delivering Simplicity.</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto">
          I'm Alex Doe, a Business Process Automation Specialist. I leverage powerful tools like n8n and Python to build intelligent workflows that streamline operations, eliminate repetitive tasks, and unlock your business's true potential.
        </p>
        <div className="mt-10">
          <a
            href="mailto:contact@alexdoe.com"
            className="bg-cyan-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-cyan-600 transition-colors duration-300"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
