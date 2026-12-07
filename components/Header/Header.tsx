import React, { useContext, useState, useEffect } from "react";
import Logo from "./Headercomp/Logo";
import DesktopMenu from "./Headercomp/DesktopMenu";
import IconMenu from "./Headercomp/IconMenu";
import MobileMenu from "./Headercomp/MobileMenu";

import { motion } from "framer-motion";
import AppContext from "../AppContextFolder/AppContext";

const Header = (props: { finishedLoading: boolean, sectionsRef }) => {
  const [ShowElement, setShowElement] = useState(false);
  const [rotate, setRotate] = useState<boolean>(false);
  const [isOnDarkSection, setIsOnDarkSection] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const appContext = useContext(AppContext);

  // Remove the listener used by the previous navbar implementation. It was
  // stored globally without cleanup and can survive Fast Refresh in dev.
  useEffect(() => {
    const legacyNavbar = appContext?.sharedState?.portfolio?.NavBar;
    const legacyScrollHandler = legacyNavbar?.IntervalEvent;

    if (typeof legacyScrollHandler === "function") {
      window.removeEventListener("scroll", legacyScrollHandler);
    }

    if (legacyNavbar) {
      legacyNavbar.IntervalEvent = null;
      legacyNavbar.scrolling = null;
      legacyNavbar.scrollSizeY = null;
    }
  }, [appContext]);

  // Reveal the navigation while scrolling, then tuck it away after scrolling stops.
  useEffect(() => {
    let animationFrame: number | undefined;
    let hideTimer: number | undefined;

    const updateDarkSection = () => {
      const projectSection = document.getElementById("SomethingIveBuiltSection");
      if (!projectSection) return;
      const rect = projectSection.getBoundingClientRect();
      setIsOnDarkSection(rect.top <= 80 && rect.bottom >= 0);
    };

    const updateNavigation = () => {
      const currentScrollY = Math.max(0, window.scrollY);

      updateDarkSection();

      if (currentScrollY <= 24 || rotate) {
        setIsNavVisible(true);
      } else {
        setIsNavVisible(true);
        if (hideTimer !== undefined) window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(() => {
          if (window.scrollY > 24 && !rotate) setIsNavVisible(false);
        }, 1200);
      }

      animationFrame = undefined;
    };

    const onScroll = () => {
      if (animationFrame === undefined) {
        animationFrame = window.requestAnimationFrame(updateNavigation);
      }
    };

    updateDarkSection();
    if (rotate || window.scrollY <= 24) {
      setIsNavVisible(true);
    }

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, [rotate]);



  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setShowElement(true);
    }, 1000);

    return () => window.clearTimeout(showTimer);
  }, []);


  // Manage body scroll when mobile menu is open
  useEffect(() => {
    if (rotate) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [rotate]);

  return (
    <>
      {/* Mobile visible Navbar component, controlling ShowElement state to hide itself and rotate itself */}
      <MobileMenu rotate={rotate} setRotate={setRotate} setShowElement={setShowElement} ShowElement={ShowElement} />
      {/* This parent element for Menu */}
      <motion.div
        initial={{ opacity: 0 }}
        transition={{
          opacity: { delay: props.finishedLoading ? 0 : 0.2, duration: 0.5 },
          y: { duration: 0.3, ease: "easeOut" },
        }}
        animate={{
          opacity: 1,
          y: isNavVisible || rotate ? 0 : "-100%",
        }}
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50 }}
        className={`w-full ${ShowElement ? "liquid-glass liquid-glass--nav" : "bg-opacity-0"} py-2 sm:py-4 will-change-transform`}
      >
        <div className="content-viewport flex items-center justify-between">
          {/* Logo and Cursor Switcher Container */}
          <div className="flex flex-row items-center gap-4">
            <Logo finishedLoading={props.finishedLoading} isOnDarkSection={isOnDarkSection} />
          </div>

          {/* Hide icon Designed by me */}

          <IconMenu
            rotate={rotate}
            setRotate={setRotate}
            setShowElement={setShowElement}
            ShowElement={ShowElement}
            finishedLoading={props.finishedLoading}
            isOnDarkSection={isOnDarkSection}
          />

          {/* ? Desktop Menu */}
          <DesktopMenu finishedLoading={props.finishedLoading} isOnDarkSection={isOnDarkSection} />
        </div>
      </motion.div>
    </>
  );
};
export default Header;
