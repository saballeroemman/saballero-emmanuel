import { BsGithub, BsBoxArrowUpRight } from "react-icons/bs";

const projects = [
  {
    title: "Movie Watchlist",
    description:
      "A responsive movie and TV watchlist web application built with React and Tailwind CSS, powered by real-time entertainment data from the TMDB API.",
    image: "/projects/movie_watch_list.jpg",
    tags: ["React", "Tailwind CSS", "TMDB API", "Local Storage"],
    link: "https://react-tailwind-movie-watchlist.vercel.app/",
    github: "https://github.com/saballeroemman/react-tailwind-movie-watchlist",
  },
  {
    title: "To Do List",
    description:
      "A simple, responsive To-Do List web app built with React and Tailwind CSS to help users organize their daily tasks.",
    image: "/projects/to_do_list.jpg",
    tags: ["React", "Tailwind CSS", "JavaScript", "Local Storage"],
    link: "https://react-tailwind-todolist-tau.vercel.app/",
    github: "https://github.com/saballeroemman/react-tailwind-todolist",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Start Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Start Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-xs font-medium tracking-wider uppercase animate-fade-in">
            My Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Building{" "}
            <span className="font-serif italic font-normal text-white">
              web experiences that matter.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Projects I’ve built to turn ideas into real-world solutions.
          </p>
        </div>

        {/* Start Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in flex flex-col"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image Preview (Clickable to Live Demo) */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden aspect-video block"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent opacity-60" />
              </a>

              {/* Start Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  {/* Title + Always-Visible Links */}
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub Repository`}
                        className="p-2 rounded-full bg-surface border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                      >
                        <BsGithub className="w-4 h-4" />
                      </a>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="p-2 rounded-full bg-surface border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                      >
                        <BsBoxArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {/* End Content */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
