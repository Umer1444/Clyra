"use client";

const techs = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL",
  "MongoDB", "Redis", "Docker", "AWS", "Tailwind CSS", "Flutter",
  "React Native", "Figma", "Vue.js", "Express", "GraphQL", "Firebase",
];

export default function TechMarquee() {
  return (
    <section className="py-12 bg-white border-y border-gray-100 overflow-hidden" aria-label="Technologies we use">
      <div
        className="flex group"
        style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}
      >
        <div className="flex gap-8 animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[...techs, ...techs].map((tech, i) => (
            <div
              key={`${tech}-${i}`}
              className="flex items-center gap-2 bg-gray-50 border border-gray-100 text-gray-600 text-sm font-medium px-4 py-2 rounded-full flex-shrink-0 hover:bg-[#f4efe3] hover:text-[#141210] hover:border-[#ece5d5] transition-colors duration-200 cursor-default select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#141210] flex-shrink-0" aria-hidden="true" />
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
