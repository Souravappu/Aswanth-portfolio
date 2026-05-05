import { Video, Palette, Volume2, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Video,
    title: "Visual Storytelling",
    description:
      "Crafting compelling narratives that engage audiences from the first frame.",
  },
  {
    icon: Palette,
    title: "Color Grading",
    description:
      "Enhancing the visual mood and ensuring a consistent cinematic look.",
  },
  {
    icon: Volume2,
    title: "Sound Design",
    description: "Mixing and designing audio to elevate the emotional impact of the story.",
  },
  {
    icon: Sparkles,
    title: "VFX & Motion",
    description:
      "Adding dynamic motion graphics and seamless visual effects.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Editing the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one frame at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am a professional video editor dedicated to crafting compelling visual narratives. With a strong foundation in modern post-production workflows, I transform raw footage into polished, engaging stories that capture attention.
              </p>
              <p>
                My expertise spans across versatile editing tools including <strong className="text-foreground">Adobe Premiere Pro</strong>, <strong className="text-foreground">CapCut Pro</strong>, <strong className="text-foreground">VN</strong>, and <strong className="text-foreground">Canva</strong>. Whether it's dynamic short-form content for social media or polished brand videos, I focus on precise pacing, seamless transitions, and high-impact visual storytelling.
              </p>
              <p>
                I thrive on creative collaboration and am constantly exploring new editing techniques to deliver content that truly stands out in today's fast-paced digital landscape.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to create cinematic experiences that are not just
                visually stunning, but emotionally resonant — stories that audiences love to
                watch and brands love to share."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
