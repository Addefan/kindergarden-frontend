import styled, { css } from 'styled-components';

export const Wrapper = styled.div`
    @media screen and (max-width: 440px) {
        display: block;
        column-gap: 0rem;
    }
    @media screen and (min-width: 440px) {
        display: flex;
        column-gap: 1rem;
    }
`

export const LeftColumn = styled.div`
  flex: 50%; 
  
  p {
    margin: 0;
  }
`

export const Title = styled.h3(
  ({ theme: { colors } }) => css`
    color: ${colors.blue};
    font-weight: bold;  
    margin-top: 1.5rem;
    font-size: 1.5rem;
`);

export const TitleInfo = styled.span`
  font-weight: bold;
`

export const BlockTitle = styled.div`
  font-weight: bold;
  margin: 1rem 0 0.3rem 0;
  font-size: 1.1rem;
`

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
`

export const Polar = styled.div`
     height: 450px;
     width: 450px;
    `