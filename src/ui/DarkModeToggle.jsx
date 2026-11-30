import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import ButtonIcon from "./ButtonIcon";
import { useDarkMode } from "../Contexts/DarkModeProvider";

const DarkModeToggle = () => {
  const { isDark, toggleDark } = useDarkMode();

  return (
    <ButtonIcon onClick={toggleDark}>
      {!isDark ? <HiOutlineMoon /> : <HiOutlineSun />}
    </ButtonIcon>
  );
};

export default DarkModeToggle;
