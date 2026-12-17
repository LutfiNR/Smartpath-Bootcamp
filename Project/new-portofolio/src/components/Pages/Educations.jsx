import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import EducationsItem from "../Elements/EduactionsItem";
import Headline from "../Elements/Headline";
import { applySeo, routeSeo } from "../../utils/seo";

const FORMAL_EDUCATIONS = [
  {
    year: "2019 - 2022",
    title: "Computer and Network Engineering",
    institution: "State Vocational High School 1 Gombong",
  },
  {
    year: "2022 - Now",
    title: "Information Technology Education",
    institution: "Lampung University",
  },
];

const CATEGORY_DATA = {
  game: {
    educations: FORMAL_EDUCATIONS,
    trainingHeadline: "Training & Matriculation",
    trainings: [
      {
        year: "2026",
        title: "Gimersia Inspire 2026 (Matriculation)",
        material: [
          "Game Design: Core mechanics, win/lose conditions, playtesting, and foundational game design principles",
          "Game Programming: Prototyping with grey boxing, basic physics and data-driven games, and practical gameplay loops",
          "Game Art: Creating 2D game art assets, implementing them in Unity, and technical artistry",
          "Game Production: Project planning, scope management, and guiding a game from concept to completion",
        ],
        institution: "Gimersia Inspire",
      },
      {
        year: "2024 - Now",
        title: "Godot Engine & GDScript Game Development",
        material: [
          "2D & 3D Scene Architecture",
          "GDScript & Signal Patterns",
          "Finite State Machines",
          "Physics, Collisions & Tilemaps",
          "UI, Audio & Game Loop Polish",
          "Game Jam Prototyping",
        ],
        institution: "Self-Paced & Project-Based",
      },
    ],
    seo: routeSeo("game", "education", {
      title: "Education — Game — Lutfi Nur Rohman",
      description:
        "Education and training of Lutfi Nur Rohman in game development — Godot Engine, GDScript, game design, and production.",
    }),
  },
  web: {
    educations: FORMAL_EDUCATIONS,
    trainingHeadline: "Training",
    trainings: [
      {
        year: "2023",
        title: "Android Developer (Kotlin) Bootcamp",
        material: [
          "Android Studio",
          "Layout Design",
          "Intents",
          "Activities",
          "RecyclerView",
          "API Requests",
          "MVVM Pattern",
          "Error Handling",
          "Local Databases",
        ],
        institution: "ID-Networkers",
      },
      {
        year: "2023",
        title: "Web Developer Bootcamp",
        material: [
          "HTML",
          "CSS",
          "Bootstrap",
          "JavaScript",
          "Creating a Portfolio Website",
        ],
        institution: "ID-Networkers",
      },
      {
        year: "2023",
        title: "Junior Web Developer",
        material: [
          "Developing intuitive and responsive UI",
          "Dynamic and interactive programming commands",
          "Organizing functions and files for maintainability",
          "Writing code according to best practices",
          "Using structured programming techniques for clarity",
          "Leveraging pre-existing libraries and components",
        ],
        institution: "Digitalent Kominfo",
      },
      {
        year: "2024",
        title: "Fullstack Web Developer",
        material: [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "ReactJS",
          "ExpressJS",
          "NodeJS",
          "Creating Portfolio Websites",
        ],
        institution: "Smartpath",
      },
    ],
    seo: routeSeo("web", "education", {
      title: "Education — Web — Lutfi Nur Rohman",
      description:
        "Education and training of Lutfi Nur Rohman in web development — Android, React, Express, Node, TypeScript, and fullstack bootcamps.",
    }),
  },
  network: {
    educations: FORMAL_EDUCATIONS,
    trainingHeadline: "Training",
    trainings: [
      {
        year: "2023",
        title: "Cisco CCNA Bootcamp",
        material: [
          "Network Fundamentals",
          "Switching",
          "Routing",
          "VLAN",
          "STP",
          "Network Management",
          "NAT",
          "FHRP",
          "ACL",
          "Etherchannel",
          "Port Security",
        ],
        institution: "ID-Networkers",
      },
      // TODO: Add any additional MikroTik / Linux / Security trainings later
    ],
    seo: routeSeo("network", "education", {
      title: "Education — Network — Lutfi Nur Rohman",
      description:
        "Education and training of Lutfi Nur Rohman in networking — Cisco CCNA, routing, switching, VLAN, STP, NAT, ACL, and port security.",
    }),
  },
};

const Educations = () => {
  const { pathname } = useLocation();

  const categoryKey = pathname.split("/")[1] || "game";
  const currentData = CATEGORY_DATA[categoryKey] || CATEGORY_DATA.game;

  useEffect(() => {
    applySeo(currentData.seo);
  }, [categoryKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      key={categoryKey}
      className="container mx-auto px-4 py-8 min-h-dvh text-primary"
    >
      {/* Formal Educations */}
      <div className="flex justify-center">
        <Headline
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="text-center inline-block"
        >
          Educations
        </Headline>
      </div>
      <div className="relative flex justify-center">
        <div className="md:w-2/3">
          {currentData.educations.map((item, index) => (
            <EducationsItem
              key={`${item.title}-${index}`}
              year={item.year}
              title={item.title}
              institution={item.institution}
              isEven={index % 2 === 0}
            />
          ))}
        </div>
      </div>

      {/* Category-Specific Trainings */}
      {currentData.trainings?.length > 0 && (
        <>
          <div className="flex justify-center mt-12">
            <Headline
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, type: "spring" }}
              className="text-center inline-block"
            >
              {currentData.trainingHeadline}
            </Headline>
          </div>
          <div className="relative flex md:justify-center">
            <div className="md:w-2/3">
              {currentData.trainings.map((item, index) => (
                <EducationsItem
                  key={`${item.title}-${index}`}
                  year={item.year}
                  title={item.title}
                  institution={item.institution}
                  material={item.material}
                  isEven={index % 2 === 0}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default Educations;
