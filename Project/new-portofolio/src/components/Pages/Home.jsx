import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import myPhoto from "../../assets/my-photo.png";
import Headline from "../Elements/Headline";
import Subheadline from "../Elements/Subheadline";
import Content from "../Elements/Content";
import { applySeo, routeSeo } from "../../utils/seo";

const CATEGORY_DATA = {
  game: {
    headline: "Hey there, I'm Upik",
    subheadline: "Game Developer",
    content:
      "I craft engaging interactive worlds and gameplay experiences using Godot and GDScript. Let's bring fun ideas to life!",
    seo: routeSeo("game", null, {
      title: "Game — Lutfi Nur Rohman",
      description:
        "Game development by Lutfi Nur Rohman — engaging interactive worlds and gameplay experiences built with Godot and GDScript.",
    }),
  },
  web: {
    headline: "Hey there, I'm Upik",
    subheadline: "Frontend Web Developer",
    content:
      "I create beautiful and functional web experiences with modern technologies. Let's build something amazing together!",
    seo: routeSeo("web", null, {
      title: "Web — Lutfi Nur Rohman",
      description:
        "Frontend web development by Lutfi Nur Rohman — beautiful, functional web experiences built with modern technologies.",
    }),
  },
  network: {
    headline: "Hey there, I'm Upik",
    subheadline: "Network Engineer",
    content:
      "I design, configure, and troubleshoot reliable network infrastructures and security topologies. Let's build resilient connections!",
    seo: routeSeo("network", null, {
      title: "Network — Lutfi Nur Rohman",
      description:
        "Network engineering by Lutfi Nur Rohman — reliable network infrastructures and security topologies.",
    }),
  },
};

const Home = () => {
  const { pathname } = useLocation();

  // Extract the first path segment ("/game" -> "game", "/web/projects" -> "web")
  const categoryKey = pathname.split("/")[1] || "web";
  const currentData = CATEGORY_DATA[categoryKey] || CATEGORY_DATA.web;

  // Apply per-category OG/meta whenever the route changes
  useEffect(() => {
    applySeo(currentData.seo);
  }, [categoryKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="container mx-auto px-4 py-8 min-h-dvh flex items-center">
      <div
        key={categoryKey}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-center"
      >
        <div className="flex flex-col justify-center">
          <div>
            <Headline
              initial={{ opacity: 0, x: -200 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, type: "spring" }}
            >
              {currentData.headline}
            </Headline>
          </div>
          <div>
            <Subheadline
              initial={{ opacity: 0, x: -200 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, type: "spring", delay: 0.2 }}
            >
              {currentData.subheadline}
            </Subheadline>
          </div>
          <div>
            <Content
              initial={{ opacity: 0, x: -200 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, type: "spring", delay: 0.4 }}
            >
              {currentData.content}
            </Content>
          </div>
        </div>

        <motion.div
          className="flex justify-center items-center"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <img src={myPhoto} alt="Upik" className="h-auto max-w-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
