import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Fragments/Navbar";
import CategoryLayout from "./layouts/CategoryLayout";
import LandingPage from "./components/Pages/LandingPage";
import Home from "./components/Pages/Home";
import About from "./components/Pages/About";
import Experiences from "./components/Pages/Experiences";
import Educations from "./components/Pages/Educations";
import Skills from "./components/Pages/Skills";
import Project from "./components/Pages/Project";
import ContactPage from "./components/Pages/ContactPage";

export const AppContent = () => {
  const location = useLocation();

  const showNavbar =
    location.pathname.startsWith("/game") ||
    location.pathname.startsWith("/web") ||
    location.pathname.startsWith("/network");

  const pages = (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="experiences" element={<Experiences />} />
      <Route path="educations" element={<Educations />} />
      <Route path="skills" element={<Skills />} />
      <Route path="projects" element={<Project />} />
      <Route path="contact" element={<ContactPage />} />
    </>
  );

  return (
    <div className="bg-secondary mx-auto font-pixel">
      {showNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route element={<CategoryLayout />}>
          <Route path="/game">{pages}</Route>
          <Route path="/web">{pages}</Route>
          <Route path="/network">{pages}</Route>
        </Route>
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
