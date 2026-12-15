import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Card from "../Elements/Card";
import Headline from "../Elements/Headline";
import Subheadline from "../Elements/Subheadline";

const CATEGORY_DATA = {
  game: {
    headline: "Skills & Tools",
    skills: ["Game Design", "Game Programming", "2D Animation", "Draw 2D"],
    tools: [
      {
        name: "Godot Engine & GDScript",
        path: "https://godotengine.org/assets/press/logo_large_color_light.png",
      },

      {
        name: "Aseprite",
        path: "https://www.computerhope.com/jargon/a/aseprite.png",
      },
      {
        name: "Figma",
        path: "/assets/Figma.png",
      },
      {
        name: "Git",
        path: "/assets/Git.png",
      },
    ],
  },
  web: {
    headline: "Skills & Tools",
    skills: [
      "Frontend Development",
      "Backend Development",
      "Responsive UI Design",
      "REST API Integration",
    ],
    tools: [
      {
        name: "HTML",
        path: "/assets/Html 5.png",
      },
      {
        name: "CSS",
        path: "/assets/CSS3.png",
      },
      {
        name: "Bootstrap",
        path: "/assets/Bootstrap.png",
      },
      {
        name: "Tailwind",
        path: "/assets/Tailwind CSS.png",
      },
      {
        name: "Javascript",
        path: "/assets/JavaScript.png",
      },
      {
        name: "React JS",
        path: "/assets/React.svg",
      },
      {
        name: "Next JS",
        path: "/assets/Next.png",
      },
      {
        name: "Node JS",
        path: "/assets/Nodejs.png",
      },
      {
        name: "Git",
        path: "/assets/Git.png",
      },
      {
        name: "Figma",
        path: "/assets/Figma.png",
      },
    ],
  },
  network: {
    headline: "Skills & Tools",
    skills: [
      // TODO: Refine with your Network Engineering skills later
      "Routing & Switching",
      "VLAN & Subnetting",
      "Network Security",
      "Server Administration",
    ],
    tools: [
      // TODO: Update with your actual icon files in /public/assets/
      {
        name: "Cisco",
        path: "/assets/Cisco.png",
      },
      {
        name: "MikroTik",
        path: "/assets/Mikrotik.png",
      },
      {
        name: "Linux",
        path: "/assets/Linux.png",
      },
      {
        name: "Wireshark",
        path: "/assets/Wireshark.png",
      },
    ],
  },
};

const Skills = () => {
  const { pathname } = useLocation();

  const categoryKey = pathname.split("/")[1] || "game";
  const currentData = CATEGORY_DATA[categoryKey] || CATEGORY_DATA.game;

  return (
    <section
      key={categoryKey}
      className="container mx-auto px-4 py-12 min-h-dvh text-primary flex flex-col justify-center"
    >
      <div className="flex justify-center">
        <Headline
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="text-center inline-block"
        >
          {currentData.headline}
        </Headline>
      </div>

      {/* Skills Section */}
      {currentData.skills?.length > 0 && (
        <div className="mt-8">
          <div className="flex justify-center mb-4">
            <Subheadline
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: "spring", delay: 0.2 }}
            >
              Skills
            </Subheadline>
          </div>

          <div className="flex flex-wrap gap-4 justify-center items-center max-w-3xl mx-auto">
            {currentData.skills.map((skill, index) => (
              <motion.div
                key={`${categoryKey}-skill-${skill}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  type: "spring",
                  delay: 0.2 + index * 0.08,
                }}
                whileHover={{ x: -4, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-secondary border-2 border-primary px-5 py-2.5 font-bold text-sm md:text-base shadow-none hover:shadow-primary-sm transition-shadow duration-200 cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Tools Section */}
      {currentData.tools?.length > 0 && (
        <div className="mt-12">
          <div className="flex justify-center mb-6">
            <Subheadline
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: "spring", delay: 0.4 }}
            >
              Tools
            </Subheadline>
          </div>

          <div className="flex flex-wrap gap-6 md:gap-12 justify-center items-center">
            {currentData.tools.map((item, index) => (
              <Card
                key={`${categoryKey}-tool-${item.name}`}
                srcImg={item.path}
                name={item.name}
                delay={index}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Skills;
