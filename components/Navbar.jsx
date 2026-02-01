import { useEffect, useState } from "react";


export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 90) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav className={`navBarContainer ${visible ? "show" : "hide"}`}>
      <span id="comName">Linktree</span>
      <a className="navBarEle">Products</a>
      <a className="navBarEle">Templates</a>
      <a className="navBarEle">Marketplace</a>
      <a className="navBarEle">Learn</a>
      <a className="navBarEle">Pricing</a>
      <button id="logIn">Log in</button>
      <button id="signUp">Sign up</button>
    </nav>
  );
}
