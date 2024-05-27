import styled from "styled-components";

export const BlockTitle = styled.div`
  font-weight: bold;
  margin: 1rem 0 0.3rem 0;
  font-size: 1.1rem;
`;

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

export const Polar = styled.div`
  height: 450px;
  width: 450px;
`;

export const ModalContent = styled.div`
  white-space: pre-wrap;
`;
