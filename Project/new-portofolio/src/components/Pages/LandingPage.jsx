import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const LandingPage = () => {
  const categories = [
    {
      title: "Game Development",
      description:
        "Explore my game development journey, projects, and experiences.",
      tags: ["Godot", "GDScript", "Gameplay"],
      path: "/game",
      number: "01",
    },
    {
      title: "Web Development",
      description:
        "Discover my web applications, frontend projects, and skills.",
      tags: ["React", "Tailwind", "Full-Stack"],
      path: "/web",
      number: "02",
    },
    {
      title: "Network Engineering",
      description:
        "Explore my networking knowledge, configurations, and projects.",
      tags: ["Routing", "Security", "Infrastructure"],
      path: "/network",
      number: "03",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  return (
    <main className="min-h-dvh w-full flex flex-col justify-between px-6 py-8 md:px-12 md:py-10 bg-[radial-gradient(color-mix(in_oklab,var(--color-primary)_14%,transparent)_1px,transparent_1px)] bg-size-[22px_22px]">
      {/* Top Status Bar */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-5xl mx-auto flex justify-between items-center text-xs font-mono tracking-wider text-primary"
      >
        <span className="font-bold">LNR // PORTFOLIO</span>
        <span className="inline-flex items-center gap-2 border border-primary px-2.5 py-1 bg-secondary">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          AVAILABLE
        </span>
      </motion.header>

      {/* Center Content */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-5xl mx-auto my-auto py-10"
      >
        {/* Welcome Hero */}
        <motion.div
          variants={itemVariants}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="inline-block text-primary font-mono text-xs sm:text-sm tracking-[0.25em] uppercase border-b-2 border-primary pb-1 mb-4">
            Welcome to my portfolio
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary tracking-tight mb-5">
            I&apos;m Lutfi Nur Rohman
          </h1>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Welcome to my digital space. I&apos;m passionate about technology,
            creativity, and building things. Choose a category below to explore
            my journey.
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <motion.div
              key={category.path}
              variants={itemVariants}
              whileHover={{ x: -4, y: -4 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="flex"
            >
              <Link
                to={category.path}
                className="group flex-1 flex flex-col justify-between bg-primary text-secondary p-6 sm:p-7 border-2 border-primary
                shadow-none hover:shadow-primary-lg active:shadow-primary-sm focus-visible:shadow-primary-lg
                focus-visible:outline-none transition-shadow duration-200"
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex justify-between items-center font-mono text-xs opacity-75 pb-4 mb-6 border-b border-secondary/20">
                    <span>CATEGORY {category.number}</span>
                    <span className="text-xl leading-none group-hover:translate-x-1.5 transition-transform duration-200">
                      →
                    </span>
                  </div>

                  {/* Card Title & Description */}
                  <h2 className="text-xl md:text-2xl font-bold mb-3">
                    {category.title}
                  </h2>

                  <p className="text-sm opacity-80 leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                {/* Card Bottom Tags & CTA */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {category.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 border border-secondary/25 opacity-80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase pt-3 border-t border-secondary/20">
                    <span>Explore More</span>
                    <span className="group-hover:translate-x-2 transition-transform duration-200">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-primary text-xs font-mono pt-4 border-t border-primary/15"
      >
        <p>
          © {new Date().getFullYear()} Lutfi Nur Rohman. All rights reserved.
        </p>
        <p>SELECT A CATEGORY TO BEGIN</p>
      </motion.footer>
    </main>
  );
};

export default LandingPage;
