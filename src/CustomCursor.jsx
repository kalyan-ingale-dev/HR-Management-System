import { useEffect } from "react";
import "./CustomCursor.css";

function CustomCursor() {
  useEffect(() => {
    const cursor = document.querySelector(".custom-cursor");

    if (!cursor) return;

    const moveCursor = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;

      const target = e.target.closest(
        "button, a, input, select, textarea, .card, tr, td, th, .sidebar, .nav-item"
      );

      cursor.classList.toggle("hover", Boolean(target));
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return <div className="custom-cursor"></div>;
}

export default CustomCursor;