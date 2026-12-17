import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import CustomCarousel from "../Elements/CustomCarousel";
import Headline from "../Elements/Headline";
import { applySeo, routeSeo } from "../../utils/seo";

const CATEGORY_DATA = {
  game: {
    headline: "Projects",
    projects: [
      {
        title: "Troubleshooter",
        description:
          "A puzzle-adventure game built with Godot Engine where players diagnose and resolve system anomalies through interactive mechanics and problem-solving.",
        image: "/assets/Troubleshooter.png",
        link: "https://upikirin.itch.io/troubleshooter",
        details: {
          what: "A puzzle-adventure game where players diagnose and resolve system anomalies through interactive mechanics and problem-solving.",
          purpose:
            "Built to explore diagnostic-style gameplay loops and turn problem-solving into a satisfying, hands-on player experience.",
          build:
            "Developed in Godot Engine with GDScript — custom state machines for puzzle logic, signal-driven UI, and tile-based scenes for the environments.",
          struggle:
            "Balancing puzzle difficulty so it felt challenging without being frustrating, and keeping the diagnostic flow readable under time pressure.",
          solved:
            "Playtested iteratively, added progressive hints, and refactored puzzle states into reusable finite state machines to keep the logic clean and tunable.",
        },
      },
      {
        title: "Make Him Starbound",
        description:
          "Play as the Guardian Angel of Mike, a depressed boy with a 'Locked In' heart. Orbit around space and collect stars to form beautiful constellations for him to gaze at, and make him starbound. Built for Major Jam 8: Wonder.",
        image: "/assets/make-him-starbound.png",
        link: "https://itch.io/jam/major-jam-8-wonder/rate/4644284",
        details: {
          what: "A short narrative game where you play as Mike's Guardian Angel, orbiting space to collect stars and form constellations for him.",
          purpose:
            "Created for Major Jam 8: Wonder — a game jam entry exploring emotional storytelling through simple, meditative mechanics.",
          build:
            "Built with Godot Engine and GDScript during a jam window — orbital movement, star collection, constellation drawing, and a minimal UI.",
          struggle:
            "Scope and time pressure: designing a meaningful narrative and polished feel within the tight jam deadline.",
          solved:
            "Cut scope early to a single core mechanic (orbiting + collecting), reused simple state logic, and focused polish on the constellation feedback loop.",
        },
      },
      {
        title: "Operasi Konoha - Hacking Simulation Game",
        description:
          "Operasi Konoha is an engaging hacking simulation game that challenges players to solve puzzles and complete missions using their coding skills.",
        image: "/assets/operasi-konoha.png",
        link: "https://operasi-konoha.vercel.app/",
        details: {
          what: "A hacking simulation game where players solve puzzles and complete missions using coding-style commands.",
          purpose:
            "Built to make programming concepts feel like gameplay — turning logic and problem-solving into a mission-driven experience.",
          build:
            "Web-based build with a command-style interface, mission scripting, and a puzzle/validation system for checking player input.",
          struggle:
            "Designing a command parser and validation system flexible enough for open-ended player input without breaking missions.",
          solved:
            "Defined a strict command grammar, added input normalization, and structured missions as data-driven puzzle definitions so new ones could be added quickly.",
        },
      },
    ],
    seo: routeSeo("game", "project", {
      title: "Projects — Game — Lutfi Nur Rohman",
      description:
        "Game development projects by Lutfi Nur Rohman — Troubleshooter, Make Him Starbound, Operasi Konoha, and more built with Godot Engine and GDScript.",
    }),
  },
  web: {
    headline: "Projects",
    projects: [
      {
        title: "Laboratory Booking System",
        description:
          "An efficient system for managing laboratory bookings, allowing users to schedule and track their appointments seamlessly.",
        image: "/assets/labooking.png",
        link: "https://labooking.vercel.app/",
        details: {
          what: "A booking system for laboratories that lets users schedule, view, and track appointments.",
          purpose:
            "Built to replace manual lab scheduling with a clear, self-service flow that reduces double-bookings and admin overhead.",
          build:
            "Built as a web app with a booking form, calendar/availability logic, and a dashboard for managing reservations.",
          struggle:
            "Preventing overlapping bookings and handling time-slot conflicts reliably across users.",
          solved:
            "Added server-side validation for slot availability, locked conflicting slots atomically, and surfaced clear error states in the UI.",
        },
      },
      {
        title: "Sispras - School inventory management system",
        description:
          "An efficient system for managing school inventory, allowing users to track stock levels, orders, and sales seamlessly.",
        image: "/assets/Sispras.png",
        link: "https://github.com/LutfiNR/sispras",
        details: {
          what: "A school inventory management system for tracking stock levels, orders, and sales.",
          purpose:
            "Built to give schools a centralized way to manage inventory instead of scattered spreadsheets and manual records.",
          build:
            "Fullstack web app — CRUD for items, stock tracking, order/sales records, and reporting views.",
          struggle:
            "Keeping stock counts accurate across concurrent updates and reconciling orders/sales with current inventory.",
          solved:
            "Centralized stock mutations through a single service layer, added validation on every transaction, and kept an audit-friendly record of changes.",
        },
      },
      {
        title: "CritCAT - Computer Adaptive Test for Critical Thinking",
        description:
          "CRIT CAT is an innovative Computerized Adaptive Testing (CAT) platform specifically designed to measure and help develop your critical thinking skills.",
        image: "/assets/crit-cat.png",
        link: "https://crit-cat.vercel.app/",
        details: {
          what: "A Computerized Adaptive Testing platform that measures and helps develop critical thinking skills.",
          purpose:
            "Built to deliver adaptive assessments — adjusting question difficulty to the test-taker's ability for a more accurate measure.",
          build:
            "Web app with an adaptive scoring/selection algorithm, question bank, and a results/analytics view.",
          struggle:
            "Implementing adaptive item selection (choosing the next question based on ability estimate) correctly and transparently.",
          solved:
            "Modeled ability estimation and item selection as a clear, testable module, validated it against known scenarios, and exposed progress feedback in the UI.",
        },
      },
      {
        title: "Vecty Landing Page",
        description:
          "A modern and responsive landing page for Vecty, showcasing its features and services with a sleek design.",
        image: "/assets/vecty.png",
        link: "https://lutfinr.github.io/DicodingProject/Vecty/",
        details: {
          what: "A responsive landing page for Vecty showcasing its features and services.",
          purpose:
            "Built as a design-focused exercise in responsive layout, visual hierarchy, and clean landing-page structure.",
          build:
            "Static HTML/CSS/JS landing page with responsive breakpoints and component-style sections.",
          struggle:
            "Making the layout look polished across mobile, tablet, and desktop without bloating the CSS.",
          solved:
            "Used a mobile-first approach, a small set of reusable utility classes, and tested breakpoints systematically.",
        },
      },
      {
        title: "Calories Counter Application",
        description:
          "A handy application to help users keep track of their calorie intake and maintain a balanced diet effortlessly.",
        image: "/assets/calories-track.png",
        link: "https://calorie-track-group2.vercel.app/",
        details: {
          what: "An application for tracking daily calorie intake to support a balanced diet.",
          purpose:
            "Built to make calorie tracking simple and approachable for everyday users.",
          build:
            "Web app with food entry logging, calorie totals, and daily summaries.",
          struggle:
            "Designing an entry flow fast enough that users actually keep logging throughout the day.",
          solved:
            "Streamlined the add-entry flow, defaulted sensible values, and showed live totals so feedback was immediate.",
        },
      },
      {
        title: "Bookshelf Application",
        description:
          "A virtual bookshelf app to organize and manage your book collection, providing easy access to your favorite reads.",
        image: "/assets/Bookshelf.png",
        link: "https://lutfinr.github.io/DicodingProject/BookshelfApp/",
        details: {
          what: "A virtual bookshelf for organizing and managing a book collection.",
          purpose:
            "Built to practice state management and persistent client-side storage in a focused, real-world app.",
          build:
            "Front-end app with book add/remove, read/unread status, and localStorage persistence.",
          struggle:
            "Keeping UI state in sync with persisted data across reloads and multiple actions.",
          solved:
            "Centralized state updates, wrote to storage on every mutation, and derived the rendered list from state to avoid drift.",
        },
      },
      {
        title: "To Do List Application",
        description:
          "A simple yet powerful to-do list application to help users manage their tasks and stay organized on a daily basis.",
        image: "/assets/todolist.png",
        link: "https://lutfinr.github.io/DicodingProject/TodoApp/",
        details: {
          what: "A to-do list app for managing daily tasks and staying organized.",
          purpose:
            "Built as a compact exercise in CRUD, state handling, and clean, usable UI.",
          build:
            "Front-end app with task add/edit/complete/delete and persistent storage.",
          struggle:
            "Keeping the interaction simple while still supporting editing and completion states cleanly.",
          solved:
            "Kept a single source of truth for tasks, made every action a pure state update, and persisted on each change.",
        },
      },
      {
        title: "Hill's Collection",
        description:
          "An elegant online store for Hill's Collection, offering a wide range of fashionable items with a seamless shopping experience.",
        image: "/assets/bytesfest-1.png",
        link: "#",
        details: {
          what: "An online storefront for Hill's Collection featuring fashion items.",
          purpose:
            "Built to present a product catalog with an elegant, seamless shopping experience.",
          build:
            "Front-end storefront with product listings, detail views, and a cart-style flow.",
          struggle:
            "Making the catalog feel premium and fast while keeping navigation simple.",
          solved:
            "Focused on a clean grid layout, consistent card styling, and lightweight interactions.",
        },
      },
      {
        title: "FITE Football Academy",
        description:
          "A comprehensive platform for FITE Football Academy, featuring information about training programs, schedules, and events.",
        image: "/assets/fite.png",
        link: "#",
        details: {
          what: "A platform for FITE Football Academy with training programs, schedules, and events.",
          purpose:
            "Built to centralize academy information so parents and players can find programs and schedules easily.",
          build:
            "Front-end site with structured sections for programs, schedule, and events.",
          struggle:
            "Organizing a lot of informational content without overwhelming the visitor.",
          solved:
            "Used clear section hierarchy, concise cards, and straightforward navigation.",
        },
      },
      {
        title: "hARi - Hardware Insights",
        description:
          "Interactive AR learning application for exploring computer hardware components and their functionalities.",
        image: "/assets/Hari.jpg",
        link: "https://drive.google.com/file/d/1EUymjW5fz1SQ_-RAczY3C_64ObZCc6SB/view?usp=sharing",
        details: {
          what: "An interactive AR learning app for exploring computer hardware components and their functions.",
          purpose:
            "Built to make hardware education more engaging by letting learners inspect components in augmented reality.",
          build:
            "AR-based mobile app with component models, interactive labels, and informational overlays.",
          struggle:
            "Getting AR tracking stable and keeping the learning content readable in an AR overlay.",
          solved:
            "Focused on reliable markers/targets, kept overlays minimal, and structured content into short, scannable info panels.",
        },
      },
    ],
    seo: routeSeo("web", "project", {
      title: "Projects — Web — Lutfi Nur Rohman",
      description:
        "Web development projects by Lutfi Nur Rohman — Laboratory Booking System, Sispras, CritCAT, landing pages, and more.",
    }),
  },
  network: {
    headline: "Projects",
    projects: [
      // TODO: Add your Network Engineering topologies, VLAN/Routing labs, or server projects here
    ],
    seo: routeSeo("network", "project", {
      title: "Projects — Network — Lutfi Nur Rohman",
      description:
        "Networking projects by Lutfi Nur Rohman — topologies, VLAN/routing labs, and server infrastructure experiments.",
    }),
  },
};

const ProjectShowcase = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  return (
    <>
      <CustomCarousel items={projects} onIndexChange={setActiveIndex} />

      {activeProject?.details && (
        <div className="mt-6 w-full max-w-3xl border border-primary p-4 font-mono text-sm">
          <h3 className="text-lg font-bold mb-3">{activeProject.title}</h3>
          <dl className="space-y-3">
            <div>
              <dt className="font-bold">What is it</dt>
              <dd className="opacity-90">{activeProject.details.what}</dd>
            </div>
            <div>
              <dt className="font-bold">Purpose</dt>
              <dd className="opacity-90">{activeProject.details.purpose}</dd>
            </div>
            <div>
              <dt className="font-bold">How it was built</dt>
              <dd className="opacity-90">{activeProject.details.build}</dd>
            </div>
            <div>
              <dt className="font-bold">Struggle</dt>
              <dd className="opacity-90">{activeProject.details.struggle}</dd>
            </div>
            <div>
              <dt className="font-bold">How I solved it</dt>
              <dd className="opacity-90">{activeProject.details.solved}</dd>
            </div>
          </dl>
        </div>
      )}
    </>
  );
};

const Project = () => {
  const { pathname } = useLocation();

  const categoryKey = pathname.split("/")[1] || "game";
  const currentData = CATEGORY_DATA[categoryKey] || CATEGORY_DATA.game;

  // apply per-category SEO
  useEffect(() => {
    applySeo(currentData.seo);
  }, [categoryKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="container mx-auto p-4 min-h-dvh text-primary flex flex-col justify-start mt-12">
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

      <div className="carousel-container flex justify-center items-center flex-col mt-6">
        {currentData.projects.length > 0 ? (
          // key remounts ProjectShowcase on category change → activeIndex resets to 0
          <ProjectShowcase key={categoryKey} projects={currentData.projects} />
        ) : (
          <p className="text-sm font-mono opacity-75 border border-primary px-4 py-2">
            Projects coming soon.
          </p>
        )}
      </div>
    </section>
  );
};

export default Project;
