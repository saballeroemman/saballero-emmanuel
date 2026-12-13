import TechStack from "./Skills";

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* 1. Header placed ABOVE the 2-column grid */}
        <div className="mb-8 animate-fade-in">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            About Me
          </span>
        </div>

        {/* 2. Grid wraps ONLY the content under the header, using items-start */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                Hi, I’m Emmanuel Saballero, a Data Analyst transitioning into
                Front-End Development with a passion for turning ideas into
                clean, interactive, and user-friendly websites.
              </p>
              <p>
                Bringing a strong foundation in analytical problem-solving and
                attention to detail, I spend my days building projects, solving
                coding challenges, and learning how the web works from the
                ground up. My current focus is on mastering core web
                technologies like HTML, CSS, and JavaScript, alongside modern
                tools like React, Tailwind CSS, and Git.
              </p>
              <p>
                Right now, I am actively looking for entry-level roles,
                internships, or freelance opportunities where I can contribute
                to a team, learn from experienced developers, and help build
                meaningful web experiences.
              </p>
            </div>
          </div>

          {/* Right Column: w-full lets the TechStack card stretch cleanly to the grid edge */}
          <div className="w-full animate-fade-in">
            <TechStack />
          </div>

        </div>
      </div>
    </section>
  );
};
