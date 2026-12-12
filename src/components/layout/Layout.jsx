import { useRouter } from "next/router";
import { useRef } from "react";
import useMotion from "@/src/hooks/useMotion";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout({ children }) {
  const mainRef = useRef(null);
  const { pathname } = useRouter();
  useMotion(mainRef, pathname);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main key={pathname} id="main" ref={mainRef} className={pathname === "/" ? "home-enter" : "page-enter"}>
        {children}
      </main>
      <Footer />
    </>
  );
}
