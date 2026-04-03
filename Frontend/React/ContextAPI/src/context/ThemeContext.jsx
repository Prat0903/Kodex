import { createContext, useState } from "react";

export let ThemeContext = createContext();

export let ThemeProvider = ({ children }) => {
  let [theme, setTheme] = useState("Dark");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
