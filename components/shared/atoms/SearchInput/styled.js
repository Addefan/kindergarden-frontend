import styled from 'styled-components';
import { ReactComponent as SearchIcon } from 'public/image/loupe.svg';

export const StyledSearchInput = styled.input`
  border-radius: 4px;
  width: 18rem;
  height: 2.25rem;
  border: none;
  padding-left: 2.3rem;
`;

export const StyledSearchIcon = styled(SearchIcon)`
  position: absolute;
  top: 0.625rem;
  left: 0.625rem;
`;

export const StyledInputWrapper = styled.div`
  position: relative;
  margin-right: 1rem;
`;
