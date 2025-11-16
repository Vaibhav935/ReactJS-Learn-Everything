import React, { useContext, useState } from "react";
import { ThemeDataContext } from "../context/ThemeContext";

const Button = () => {
  const [theme, setTheme] = useContext(ThemeDataContext);
  const [toggle, setToggle] = useState(true);

  const changeTheme = () => {
    setToggle((prev) => !prev);

    toggle ? setTheme("dark") : setTheme("light");
  };

  return (
    <div>
      <button
        onClick={changeTheme}
        className="px-4 py-2 rounded bg-cyan-500 m-5 cursor-pointer active:scale-95"
      >
        Change Theme to {theme}
      </button>
    </div>
  );
};

export default Button;
