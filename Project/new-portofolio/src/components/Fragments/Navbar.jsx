import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import logoUpik from "../../assets/logo-upik.png";
import NavbarLink from "../Elements/NavbarLink";
import arrowDown from "../../assets/arrow-down.svg";
import Dropdown from "../Elements/Dropdown";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();

  // Get current category
  const category = location.pathname.split("/")[1];

  // Generate dynamic paths
  const getPath = (path = "") => {
    return `/${category}${path ? `/${path}` : ""}`;
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-transparent md:px-16 py-4 px-4">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <Link to={getPath()}>
            <img src={logoUpik} alt="Upik Logo" className="w-8" />
          </Link>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden md:flex space-x-4">
          <NavbarLink to={getPath()}>Home</NavbarLink>
          <NavbarLink to={getPath("about")}>About Me</NavbarLink>

          <Dropdown
            buttonText="Resume"
            arrowSrc={arrowDown}
            left="-left-3"
            buttonClass="bg-primary text-secondary hover:shadow-primary-sm hover:translate-x-[-4px] hover:translate-y-[-4px] active:shadow-primary-sm active:translate-x-[-4px] active:translate-y-[-4px] transition-transform px-3 py-2"
            handleLinkClick={handleLinkClick}
          >
            <NavbarLink to={getPath("experiences")} className="block px-4 py-2">
              Experiences
            </NavbarLink>
            <NavbarLink to={getPath("educations")} className="block px-4 py-2">
              Educations
            </NavbarLink>
            <NavbarLink to={getPath("skills")} className="block px-4 py-2">
              Skills
            </NavbarLink>
          </Dropdown>

          <NavbarLink to={getPath("projects")}>Projects</NavbarLink>
          <NavbarLink to={getPath("contact")}>Contact</NavbarLink>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-secondary bg-primary focus:outline-none p-0.5"
          >
            <svg
              className={`w-6 h-6 transition-transform transform ${
                isOpen ? "rotate-90" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div
        className={`md:hidden h-screen overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-end mt-4 space-y-2">
          <NavbarLink
            to={getPath()}
            className="w-28 text-center"
            onClick={handleLinkClick}
          >
            Home
          </NavbarLink>

          <NavbarLink
            to={getPath("about")}
            className="w-28 text-center"
            onClick={handleLinkClick}
          >
            About Me
          </NavbarLink>

          <Dropdown
            buttonText="Resume"
            arrowSrc={arrowDown}
            left="-left-36 -top-3"
            buttonClass="w-28 text-center bg-primary text-secondary hover:shadow-primary-sm hover:translate-x-[-4px] hover:translate-y-[-4px] active:shadow-primary-sm active:translate-x-[-4px] active:translate-y-[-4px] transition-transform px-3 py-2"
            handleLinkClick={handleLinkClick}
          >
            <NavbarLink to={getPath("experiences")} className="block px-4 py-2">
              Experiences
            </NavbarLink>
            <NavbarLink to={getPath("educations")} className="block px-4 py-2">
              Educations
            </NavbarLink>
            <NavbarLink to={getPath("skills")} className="block px-4 py-2">
              Skills
            </NavbarLink>
          </Dropdown>

          <NavbarLink
            to={getPath("projects")}
            className="w-28 text-center"
            onClick={handleLinkClick}
          >
            Projects
          </NavbarLink>

          <NavbarLink
            to={getPath("contact")}
            className="w-28 text-center"
            onClick={handleLinkClick}
          >
            Contact
          </NavbarLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
