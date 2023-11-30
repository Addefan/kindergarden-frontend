import React from "react";
import { StyledSearchInput, StyledSearchIcon, StyledInputWrapper } from "./styled";

const SearchInput = ({ onChange, placeholder }) => {
  const handleChange = (event) => {
    const { value } = event?.target;
    onChange(value);
  };

  return (
    <StyledInputWrapper>
      <StyledSearchIcon />
      <StyledSearchInput
        placeholder={placeholder}
        onChange={(event) => handleChange(event)}
        data-testid="search-input"
      />
    </StyledInputWrapper>
  );
};

export default SearchInput;
