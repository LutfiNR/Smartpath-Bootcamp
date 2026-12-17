import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Headline from "../Elements/Headline";
import Subheadline from "../Elements/Subheadline";
import Content from "../Elements/Content";
import { applySeo, routeSeo } from "../../utils/seo";

const Highlight = ({ children }) => (
  <span className="bg-primary text-secondary px-1.5 py-0.5 font-semibold">
    {children}
  </span>
);

const CATEGORY_DATA = {
  game: {
    headline: "About Me",
    biography: (
      <>
        My name is <Highlight>Lutfi Nur Rohman</Highlight>, a passionate{" "}
        <Highlight>Game Developer</Highlight> with a background in Information
        Technology. I specialize in building interactive gameplay systems,
        mechanics, and 2D/3D prototypes using the{" "}
        <Highlight>Godot Engine</Highlight> and <Highlight>GDScript</Highlight>.
        I am committed to continuous learning and growth in every project I
        undertake, aiming to craft fun and memorable player experiences.
      </>
    ),
    interests: (
      <>
        I love exploring <Highlight>game design mechanics</Highlight>,
        experimenting with shaders and physics, and participating in{" "}
        <Highlight>game jams</Highlight>. Outside of development, I also enjoy
        playing <Highlight>volleyball</Highlight> and watching sports. I am
        always looking for opportunities to learn and grow as a game creator.
      </>
    ),
    seo: routeSeo("game", "about", {
      title: "About — Game — Lutfi Nur Rohman",
      description:
        "About Lutfi Nur Rohman as a Game Developer — building interactive gameplay systems, mechanics, and 2D/3D prototypes with Godot and GDScript.",
    }),
  },
  web: {
    headline: "About Me",
    biography: (
      <>
        My name is <Highlight>Lutfi Nur Rohman</Highlight>, a passionate{" "}
        <Highlight>Junior Web Developer</Highlight> with a background in
        Information Technology. I have experience in both{" "}
        <Highlight>front-end and back-end</Highlight> web development,
        proficient in languages such as{" "}
        <Highlight>HTML, CSS, and JavaScript</Highlight>. I am committed to
        continuous learning and growth in every project I undertake, aiming to
        create innovative and efficient web solutions.
      </>
    ),
    interests: (
      <>
        I love exploring <Highlight>new technologies</Highlight>, learning about
        different programming languages, and contributing to{" "}
        <Highlight>open-source projects</Highlight>. I also enjoy playing{" "}
        <Highlight>volleyball</Highlight> and watching sports. I am always
        looking for opportunities to learn and grow in my field.
      </>
    ),
    seo: routeSeo("web", "about", {
      title: "About — Web — Lutfi Nur Rohman",
      description:
        "About Lutfi Nur Rohman as a Junior Web Developer — front-end and back-end development with HTML, CSS, and JavaScript.",
    }),
  },
  network: {
    headline: "About Me",
    biography: (
      <>
        My name is <Highlight>Lutfi Nur Rohman</Highlight>, a dedicated{" "}
        <Highlight>Network Engineer</Highlight> with a background in Information
        Technology. I have hands-on experience in{" "}
        <Highlight>routing, switching, and network security</Highlight>, and
        infrastructure configuration. I am committed to continuous learning and
        growth in every project I undertake, aiming to build reliable, scalable,
        and secure network architectures.
      </>
    ),
    interests: (
      <>
        I love exploring <Highlight>network topologies</Highlight>,{" "}
        <Highlight>home-labbing</Highlight>, Linux server administration, and
        cybersecurity fundamentals. Outside of tech, I also enjoy playing{" "}
        <Highlight>volleyball</Highlight> and watching sports. I am always
        looking for opportunities to learn and grow in my field.
      </>
    ),
    seo: routeSeo("network", "about", {
      title: "About — Network — Lutfi Nur Rohman",
      description:
        "About Lutfi Nur Rohman as a Network Engineer — routing, switching, network security, and scalable infrastructure.",
    }),
  },
};

const About = () => {
  const { pathname } = useLocation();

  const categoryKey = pathname.split("/")[1] || "web";
  const currentData = CATEGORY_DATA[categoryKey] || CATEGORY_DATA.web;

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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col items-center">
            <div>
              <Subheadline
                initial={{ opacity: 0, x: -200 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, type: "spring", delay: 0.2 }}
              >
                Biography
              </Subheadline>
            </div>
            <div>
              <Content
                initial={{ opacity: 0, x: -200 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, type: "spring", delay: 0.4 }}
              >
                {currentData.biography}
              </Content>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div>
              <Subheadline
                initial={{ opacity: 0, x: 200 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, type: "spring", delay: 0.6 }}
              >
                Personal Interests
              </Subheadline>
            </div>
            <div>
              <Content
                initial={{ opacity: 0, x: 200 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, type: "spring", delay: 0.8 }}
              >
                {currentData.interests}
              </Content>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
