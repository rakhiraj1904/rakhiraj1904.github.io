import React, { useState } from "react";
import { motion } from "framer-motion";

import jsLogo from "../assets/img/skills/js.png";
import htmlLogo from "../assets/img/skills/html.png";
import cssLogo from "../assets/img/skills/css-3.png";
import BootstrapLogo from "../assets/img/skills/bootstrap.png";
import ReactLogo from "../assets/img/skills/react.png";
import UiUxLogo from "../assets/img/skills/ui-ux.png";
import DjangoLogo from "../assets/img/skills/django.png";
import PythonLogo from "../assets/img/skills/python.png";
import MongoDbLogo from "../assets/img/skills/mongodb.png";
import MysqlLogo from "../assets/img/skills/mysql.png";
import GitLogo from "../assets/img/skills/git.png";
import DockerLogo from "../assets/img/skills/docker.png";
import FigmaLogo from "../assets/img/skills/figma.png";
import VsCodeLogo from "../assets/img/skills/vs-code.png";
import LinuxLogo from "../assets/img/skills/linux.png";
import PostmanLogo from "../assets/img/skills/postman.png";

const skillsData = [
  { name: "HTML", levelLabel: "Expert", category: "frontend", icon: htmlLogo },
  { name: "CSS", levelLabel: "Expert", category: "frontend", icon: cssLogo },
  { name: "JavaScript", levelLabel: "Advanced", category: "frontend", icon: jsLogo },
  { name: "Bootstrap", levelLabel: "Advanced", category: "frontend", icon: BootstrapLogo },
  { name: "React", levelLabel: "Intermediate", category: "frontend", icon: ReactLogo },
  { name: "UI/UX", levelLabel: "Intermediate", category: "frontend", icon: UiUxLogo },

  { name: "Django", levelLabel: "Advanced", category: "backend", icon: DjangoLogo },
  { name: "Python", levelLabel: "Expert", category: "backend", icon: PythonLogo },
  { name: "MongoDB", levelLabel: "Advanced", category: "backend", icon: MongoDbLogo },
  { name: "MySQL", levelLabel: "Expert", category: "backend", icon: MysqlLogo },

  { name: "Git", levelLabel: "Advanced", category: "tools", icon: GitLogo },
  { name: "Docker", levelLabel: "Basic", category: "tools", icon: DockerLogo },
  { name: "Figma", levelLabel: "Intermediate", category: "tools", icon: FigmaLogo },
  { name: "VS Code", levelLabel: "Expert", category: "tools", icon: VsCodeLogo },
  { name: "Linux", levelLabel: "Expert", category: "tools", icon: LinuxLogo },
  { name: "Postman", levelLabel: "Advanced", category: "tools", icon: PostmanLogo },
];

const categories = ["frontend", "backend", "tools"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const filteredSkills = skillsData.filter(
    (skill) => skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 lg:py-32 relative bg-zinc-950 overflow-hidden">
      <div className="container max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <h2 className="text-left mb-12 text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-100 leading-tight">
          Technologies I<br />
          <span
            style={{
              background: 'linear-gradient(to right, #fbbf24, #fb923c)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            work with
          </span>
        </h2>

        {/* Category buttons */}
        <div className="flex justify-start flex-wrap mb-10 gap-2">
          {categories.map((category, index) => (
            <button
              key={index}
              type="button"
              className={`px-5 py-2 rounded text-sm font-semibold transition-all duration-200 capitalize ${
                activeCategory === category
                  ? "bg-[#fb923c] text-white border border-[#fb923c] shadow-[0_0_15px_rgba(251,146,60,0.4)]"
                  : "bg-transparent text-gray-300 border border-gray-600 hover:bg-white/10 hover:text-white"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={`${activeCategory}-${index}`}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.03, 
                boxShadow: "0 8px 30px rgba(0, 0, 0, 0.4)"
              }}
              className="rounded-lg flex flex-row items-center p-4 gap-4 cursor-pointer relative overflow-hidden"
              style={{
                backgroundColor: "#1c1d29", // Matched very dark blue/grey standard
                border: "1px solid rgba(255, 255, 255, 0.05)",
              }}
            >
              {/* Subtle glass effect glow inside card */}
              <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

              {/* Left-side icon */}
              {skill.icon ? (
                <img
                  src={skill.icon}
                  alt={`${skill.name} logo`}
                  className="w-[45px] h-[45px] object-contain flex-shrink-0 relative z-10"
                />
              ) : (
                <div className="w-[45px] h-[45px] rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 text-white font-bold relative z-10">
                  {skill.name.charAt(0)}
                </div>
              )}

              {/* Right-side content */}
              <div className="flex flex-col justify-center relative z-10">
                <h5 className="text-white font-bold text-[17px] mb-1 leading-tight tracking-wide">
                  {skill.name}
                </h5>
                <div>
                  <span
                    className={`inline-block px-2 py-[2px] rounded border border-transparent text-[11px] font-bold ${
                      skill.levelLabel === "Expert"
                        ? "bg-[#198754] text-white"
                        : skill.levelLabel === "Advanced"
                        ? "bg-[#0d6efd] text-white"
                        : skill.levelLabel === "Intermediate"
                        ? "bg-[#ffc107] text-black"
                        : "bg-[#6c757d] text-white"
                    }`}
                  >
                    {skill.levelLabel}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}