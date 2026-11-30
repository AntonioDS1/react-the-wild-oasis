import { useSearchParams } from "react-router";
import styled, { css } from "styled-components";
import { useCallback, useEffect } from "react";

const StyledFilter = styled.div`
  border: 1px solid var(--color-grey-100);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
  border-radius: var(--border-radius-sm);
  padding: 0.4rem;
  display: flex;
  gap: 0.4rem;
`;

const FilterButton = styled.button`
  background-color: var(--color-grey-0);
  border: none;

  ${(props) =>
    props.$active &&
    css`
      background-color: var(--color-brand-600);
      color: var(--color-brand-50);
    `}

  border-radius: var(--border-radius-sm);
  font-weight: 500;
  font-size: 1.4rem;
  /* To give the same height as select */
  padding: 0.44rem 0.8rem;
  transition: all 0.3s;

  &:hover:not(:disabled) {
    background-color: var(--color-brand-600);
    color: var(--color-brand-50);
  }
`;

const Filter = ({ filterField, options, defaultValue = "all" }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filter = searchParams.get(filterField) ?? defaultValue;

  useEffect(() => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set(filterField, defaultValue);
      params.set("page", "1");
      return params;
    });
  }, [filterField, defaultValue]);

  return (
    <StyledFilter>
      <FilterButton
        $active={filter === "all"}
        disabled={filter === "all"}
        onClick={() =>
          setSearchParams((prev) => {
            const params = new URLSearchParams(prev);
            params.set(filterField, "all");
            params.set("page", "1");
            return params;
          })
        }
      >
        All
      </FilterButton>
      {options.map((option) => (
        <FilterButton
          key={option.value}
          $active={filter === option.value}
          disabled={filter === option.value}
          onClick={() =>
            setSearchParams((prev) => {
              const params = new URLSearchParams(prev);
              params.set(filterField, option.value);
              params.set("page", "1");
              return params;
            })
          }
        >
          {option.label}
        </FilterButton>
      ))}
    </StyledFilter>
  );
};

export default Filter;

/*
export const Filter = ({ filter1Name, filter2Name }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filter1 = searchParams.get(filter1Name.replace(/\s/g, "")) === "true";

  const filter2 = searchParams.get(filter2Name.replace(/\s/g, "")) === "true";

  const handleWithDiscountFilter = () => {
    setSearchParams((prev) => {
      prev.set(filter1Name.replace(/\s/g, ""), "true");
      prev.set(filter2Name.replace(/\s/g, ""), "false");

      return prev;
    });
  };
  const handleNoDiscountFilter = () => {
    setSearchParams((prev) => {
      prev.set(filter1Name.replace(/\s/g, ""), "false");
      prev.set(filter2Name.replace(/\s/g, ""), "true");

      return prev;
    });
  };
  const handleRemoveFilters = () => {
    setSearchParams((prev) => {
      prev.delete(filter1Name.replace(/\s/g, ""));
      prev.delete(filter2Name.replace(/\s/g, ""));

      return prev;
    });
  };

  return (
    <StyledFilter>
      <FilterButton
        $active={!filter1 && !filter2}
        onClick={handleRemoveFilters}
      >
        All
      </FilterButton>
      <FilterButton $active={filter1} onClick={handleWithDiscountFilter}>
        {filter1Name}
      </FilterButton>
      <FilterButton $active={filter2} onClick={handleNoDiscountFilter}>
        {filter2Name}
      </FilterButton>
    </StyledFilter>
  );
};

export default Filter; */
