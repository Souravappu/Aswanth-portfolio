import { ArrowUpRight, Play, X } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { useState, useRef, useEffect } from "react";

const projects = [
  {
    id: 1,
    title: "Project 1",
    description: "Short cinematic travel sequence highlighting landscapes and culture.",
    preview: "/projects/video_2026-05-05_12-12-25.mp4",
    fullVideoUrl: "/projects/video_2026-05-05_12-12-25.mp4",
    tags: ["CapCut Pro"],
  },
  {
    id: 2,
    title: "Project 2",
    description: "High-energy promotional video for a lifestyle brand.",
    preview: "/projects/video_2026-05-05_12-13-02.mp4",
    fullVideoUrl: "/projects/video_2026-05-05_12-13-02.mp4",
    tags: ["Adobe Premiere Pro"],
  },
  {
    id: 3,
    title: "Project 3",
    description: "An emotional storytelling piece with intricate sound design.",
    preview: "/projects/video_2026-05-05_12-14-41.mp4",
    fullVideoUrl: "/projects/video_2026-05-05_12-14-41.mp4",
    tags: ["CapCut Pro"],
  },
  {
    id: 4,
    title: "Project 4",
    description: "Creative music video featuring VFX and dynamic transitions.",
    preview: "/projects/video_2026-05-05_12-13-42.mp4",
    fullVideoUrl: "/projects/video_2026-05-05_12-13-42.mp4",
    tags: ["CapCut Pro"],
  },
];

export const Projects = () => {
  const [activeVideo, setActiveVideo] = useState(null); // For modal

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Stories that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent video editing work, from cinematic sequences to
            commercial promos and documentaries.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} idx={idx} onPlay={() => setActiveVideo(project)} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton onClick={() => window.open('https://www.instagram.com/cinek.raft?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', '_blank')}>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-8 bg-black/95 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveVideo(null)}
        >
          <div 
            className="relative w-full max-w-7xl aspect-video rounded-xl overflow-hidden shadow-2xl bg-black border border-white/10 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cinematic Close Button */}
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-50 p-3 rounded-full bg-black/50 hover:bg-white/20 text-white backdrop-blur-md transition-all duration-300 group"
            >
              <X className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
            
            {/* Player */}
            <video 
              src={activeVideo.fullVideoUrl}
              controls
              autoPlay
              className="w-full h-full outline-none"
              style={{ maxHeight: '90vh' }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

const ProjectCard = ({ project, idx, onPlay }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(e => console.log("Autoplay blocked:", e));
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1 flex flex-col"
      style={{ animationDelay: `${(idx + 1) * 100}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Media Container */}
      <div 
        className="relative overflow-hidden aspect-video cursor-pointer"
        onClick={onPlay}
      >
        {/* Hover Video Preview (Acts as Thumbnail too) */}
        <video
          ref={videoRef}
          src={project.preview}
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        />

        <div
          className="absolute inset-0 
        bg-gradient-to-t from-card via-card/50
          to-transparent opacity-40 pointer-events-none group-hover:opacity-60 transition-opacity"
        />
        {/* Overlay Link/Play */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-70 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="p-4 rounded-full glass bg-primary/20 text-primary group-hover:scale-110 transition-all shadow-[0_0_15px_rgba(32,178,166,0.5)] flex items-center justify-center">
            <Play className="w-8 h-8 ml-1" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors cursor-pointer" onClick={onPlay}>
              {project.title}
            </h3>
            <ArrowUpRight
              className="w-5 h-5 
            text-muted-foreground group-hover:text-primary
              group-hover:translate-x-1 
              group-hover:-translate-y-1 transition-all cursor-pointer"
              onClick={onPlay}
            />
          </div>
          <p className="text-muted-foreground text-sm mt-2">
            {project.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, tagIdx) => (
            <span
              key={tagIdx}
              className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
