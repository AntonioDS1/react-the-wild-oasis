import { createContext, use, useCallback, useMemo, useState } from "react";
import { HiEllipsisVertical } from "react-icons/hi2";
import styled from "styled-components";
import useOutsideClick from "../hooks/useOutsideClick";
import { createPortal } from "react-dom";

const Menu = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
`;

const StyledToggle = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  margin-left: auto;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-700);
  }
`;

const StyledList = styled.ul`
  position: fixed;

  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-md);

  right: ${(props) => props.$position.x}px;
  top: ${(props) => props.$position.y}px;
`;

const StyledButton = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 1.2rem 2.4rem;
  font-size: 1.4rem;
  transition: all 0.2s;

  display: flex;
  align-items: center;
  gap: 1.6rem;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }
`;

const MenusContext = createContext();

export const Menus = ({ children }) => {
  const [openMenu, setOpenMenu] = useState(null);
  const [position, setPosition] = useState(null);
  const close = useCallback(() => setOpenMenu(null), []);
  const open = setOpenMenu;
  const MenusContextValue = useMemo(() => {
    return {
      openMenu,
      open,
      close,
      position,
      setPosition,
    };
  }, [openMenu, open, close, position]);
  return <MenusContext value={MenusContextValue}>{children}</MenusContext>;
};

export const useMenus = () => {
  const contextValue = use(MenusContext);
  if (contextValue === undefined)
    throw new Error("MenusContext used outside of its Provider");
  return contextValue;
};

const Toggle = ({ id }) => {
  const { open, openMenu, close, setPosition } = useMenus();

  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const rect = e.target.closest("button").getBoundingClientRect();

    setPosition({
      x: window.innerWidth - rect.right - 40,
      y: rect.bottom + 8,
    });

    if (!openMenu || openMenu !== id) open(id);
    else close();
  };

  return (
    <StyledToggle onClick={handleClick}>
      <HiEllipsisVertical />
    </StyledToggle>
  );
};
const Button = ({ children, icon, onClick }) => {
  const { close } = useMenus();

  const handleClick = (e) => {
    e.preventDefault();
    onClick?.();
    close();
  };

  return (
    <li>
      <StyledButton onClick={handleClick}>
        {icon}
        <span>{children}</span>
      </StyledButton>
    </li>
  );
};
const List = ({ id, children }) => {
  const { openMenu, close, position } = useMenus();

  const ref = useOutsideClick(openMenu, close);

  if (openMenu !== id) return null;

  return createPortal(
    <StyledList ref={ref} $position={position}>
      {children}
    </StyledList>,
    document.body,
  );
};

Menus.Menu = Menu;
Menus.Toggle = Toggle;
Menus.List = List;
Menus.Button = Button;

/* export const Menu = ({ children, openMenuId }) => {
  const { openMenu, toggleMenu } = useMenus();

  const menuRef = useOutsideClick(
    openMenu === openMenuId,
    () => toggleMenu(null),
    true,
  );

  const toggleRef = useRef(null);

  const isOpen = openMenu === openMenuId;

  const rect = toggleRef.current?.getBoundingClientRect();

  return (
    <StyledMenu>
      <StyledToggle
        ref={toggleRef}
        onClick={() => toggleMenu(isOpen ? null : openMenuId)}
      >
        <HiBars3 />
      </StyledToggle>

      {isOpen && rect && (
        <StyledList
          ref={menuRef}
          $position={{
            x: window.innerWidth - rect.right + 40,
            y: rect.top + 3,
          }}
        >
          {children}
        </StyledList>
      )}
    </StyledMenu>
  );
};

Menus.Menu = Menu; */

export default Menus;
