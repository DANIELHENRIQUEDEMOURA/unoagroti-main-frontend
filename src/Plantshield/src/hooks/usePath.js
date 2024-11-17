import { useContext } from "react";
import { pathContext } from "../context/path";

const usePath = () => {
  const context = useContext(pathContext);

  return context;
};

export default usePath;