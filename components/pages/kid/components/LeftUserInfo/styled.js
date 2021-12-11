import styled, { css } from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  column-gap: 1rem;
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

export const MainContent = styled.div`
  flex-grow: 1;
  max-width: calc(100% - 14rem);
`
