import styled, { css } from "styled-components";

export const StartEndButton = styled.button(
  ({ theme: { colors } }) => css`
    background: ${colors.blue};
    margin-top: 1rem;
    color: white;
    padding: 0.5rem;
    border: none;
    border-radius: 0.3rem;

    &:hover {
      background: ${colors.darkBlue};
    }
  `
);

export const DeleteVBmappButton = styled.button(
  ({ theme: { colors } }) => css`
    background: ${colors.blue};
    margin-top: 1rem;
    color: white;
    padding: 0.5rem;
    border: none;
    border-radius: 0.3rem;

    &:hover {
      background: ${colors.darkBlue};
    }

    &:disabled {
      background: grey;
    }
  `
);

export const VbmappLink = styled.div`
  font-size: 1.4rem;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
  a {
    color: inherit; /* Цвет текста будет унаследован от родительского элемента */
    text-decoration: none; /* Убираем подчеркивание ссылки */
  }
`;
