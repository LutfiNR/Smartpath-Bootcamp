import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Content from "../Elements/Content";
import Headline from "../Elements/Headline";
import Subheadline from "../Elements/Subheadline";
import { applySeo, routeSeo } from "../../utils/seo";

const Highlight = ({ children }) => (
  <b className="bg-primary text-secondary px-1.5 py-0.5">{children}</b>
);

const CATEGORY_DATA = {
  game: {
    headline: "Experiences",
    singleColumn: true,
    columns: [
      {
        title: "Journey & Projects",
        content: (
          <>
            While I haven&apos;t worked professionally in the game industry yet,
            I actively build my skills through hands-on projects using the{" "}
            <Highlight>Godot Engine and GDScript</Highlight>. I gained
            collaborative development experience by{" "}
            <Highlight>teaming up in game jams</Highlight>, where I worked under
            tight deadlines to design gameplay loops, mechanics, and playable
            prototypes. Currently, I am also applying my game development skills
            academically by <Highlight>building a game for my thesis</Highlight>
            , focusing on structured game architecture, interactive mechanics,
            and player experience.
          </>
        ),
      },
    ],
    seo: routeSeo("game", "experience", {
      title: "Experience — Game — Lutfi Nur Rohman",
      description:
        "Experience of Lutfi Nur Rohman in game development — Godot Engine, GDScript, game jams, collaborative prototyping, and a thesis game project.",
    }),
  },
  web: {
    headline: "Experiences",
    singleColumn: false,
    columns: [
      {
        title: "Working",
        content: (
          <>
            From 2023 to 2024, I interned at{" "}
            <Highlight>Mentor Belajarku as a Teaching Mentor</Highlight>, where
            I was responsible for developing educational materials as well as
            creating and managing engaging social media content. In 2025, I
            continued my internship experience at{" "}
            <Highlight>SMA YP Unila Bandar Lampung</Highlight> with a focus on
            technical development, where I successfully built a{" "}
            <Highlight>
              website for the school&apos;s inventory system.
            </Highlight>
          </>
        ),
      },
      {
        title: "Achievement",
        content: (
          <>
            In 2022, <Highlight>I achieved 1st Place</Highlight> in the District
            Level ITNSA LKS Competition organized by MKKS Kabupaten Kebumen.
          </>
        ),
      },
      {
        title: "Organization",
        content: (
          <>
            In 2023, I actively participated in the Unila Student Consumer
            Cooperative and joined Formatif FKIP Unila, working on academic and
            extracurricular projects. In 2024,{" "}
            <Highlight>I became the Head of The Spiritual Division</Highlight>{" "}
            for Formatif FKIP Unila, leading spiritual and community-building
            activities.
          </>
        ),
      },
    ],
    seo: routeSeo("web", "experience", {
      title: "Experience — Web — Lutfi Nur Rohman",
      description:
        "Experience of Lutfi Nur Rohman in web development — teaching mentorship, social media content, school inventory systems, and ITNSA LKS competition.",
    }),
  },
  network: {
    headline: "Experiences",
    singleColumn: false,
    columns: [
      {
        title: "Working",
        content: (
          <>
            {/* TODO: Replace with your Network Engineering work/lab experience */}
            Hands-on experience configuring{" "}
            <Highlight>local area networks, routing, and servers</Highlight>,
            alongside technical support and infrastructure troubleshooting
            across academic and lab environments.
          </>
        ),
      },
      {
        title: "Achievement",
        content: (
          <>
            In 2022, <Highlight>I achieved 1st Place</Highlight> in the District
            Level <Highlight>ITNSA LKS Competition</Highlight> (IT Network
            Systems Administration) organized by MKKS Kabupaten Kebumen.
          </>
        ),
      },
      {
        title: "Organization",
        content: (
          <>
            In 2023, I actively participated in the Unila Student Consumer
            Cooperative and joined Formatif FKIP Unila, working on academic and
            extracurricular projects. In 2024,{" "}
            <Highlight>I became the Head of The Spiritual Division</Highlight>{" "}
            for Formatif FKIP Unila, leading spiritual and community-building
            activities.
          </>
        ),
      },
    ],
    seo: routeSeo("network", "experience", {
      title: "Experience — Network — Lutfi Nur Rohman",
      description:
        "Experience of Lutfi Nur Rohman in networking — LAN configuration, routing, servers, infrastructure troubleshooting, and ITNSA LKS competition.",
    }),
  },
};

const Experiences = () => {
  const { pathname } = useLocation();

  const categoryKey = pathname.split("/")[1] || "game";
  const currentData = CATEGORY_DATA[categoryKey] || CATEGORY_DATA.game;

  useEffect(() => {
    applySeo(currentData.seo);
  }, [categoryKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="container mx-auto p-4 min-h-dvh text-primary md:overflow-hidden md:py-12 flex flex-col justify-start">
      <div key={categoryKey}>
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

        <div
          className={
            currentData.singleColumn
              ? "max-w-2xl mx-auto text-center"
              : "grid grid-cols-1 gap-12 md:grid-cols-3"
          }
        >
          {currentData.columns.map((column, index) => {
            const subheadlineDelay = 0.2 + index * 0.4;
            const contentDelay = 0.4 + index * 0.4;

            return (
              <div key={column.title}>
                <div className="flex justify-center">
                  <Subheadline
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1,
                      type: "spring",
                      delay: subheadlineDelay,
                    }}
                  >
                    {column.title}
                  </Subheadline>
                </div>
                <div>
                  <Content
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1,
                      type: "spring",
                      delay: contentDelay,
                    }}
                  >
                    {column.content}
                  </Content>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
