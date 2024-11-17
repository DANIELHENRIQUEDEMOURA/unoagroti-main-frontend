import { createContext, useState } from "react";

export const pathContext = createContext({});

export const PathProvider = ({ children }) => {
  const [path, setPath] = useState("/");
  const generatePath = (namePath) => {
    const newPath = path + namePath;
    setPath(newPath);
  };
  return (
    <pathContext.Provider value={{ path, generatePath }}>
      {children}
    </pathContext.Provider>
  );
};
