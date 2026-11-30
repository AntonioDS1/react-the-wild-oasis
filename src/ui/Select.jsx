import styled from "styled-components";
import { IoIosArrowDown } from "react-icons/io";

const StyledArrow = styled(IoIosArrowDown)`
  position: absolute;
  top: 50%;
  right: 1.8rem;
  transform: translateY(-50%);
  pointer-events: none;
  height: 2rem;
  width: 2rem;
  transition: all 0.3s ease;
`;

const StyledSelectContainer = styled.div`
  position: relative;
  &:has(select:open) ${StyledArrow} {
    transform: translateY(-50%) rotate(180deg);
  }
  min-width: max-content;
`;
const StyledSelect = styled.select`
  font-size: 1.4rem;
  padding: 1.2rem 3.2rem 0.8rem 1.2rem;
  border: 1px solid
    ${(props) =>
      props.type === "white"
        ? "var(--color-grey-100)"
        : "var(--color-grey-300)"};
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  font-weight: 500;
  box-shadow: var(--shadow-sm);
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  cursor: pointer;
`;

const Select = ({ options, activeValue, onChange, ...props }) => {
  return (
    <StyledSelectContainer>
      <StyledSelect value={activeValue} onChange={onChange} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </StyledSelect>
      <StyledArrow />
    </StyledSelectContainer>
  );
};

export default Select;
