import styled, { css } from 'styled-components';

export const Wrapper = styled.div(
  ({ theme: { colors } }) => css`
    position: sticky;
    bottom: 0;
    padding-left: 15rem;
    background: ${colors.darkBlue};
`);

export const LevelButton = styled.button(
  ({ theme: { colors }, isActive }) => css`                                                                      
    height: 5rem;                                    
    width: 10rem;
    background: ${isActive ? colors.blue : colors.darkBlue};                  
    border: 1px solid ${colors.blue};     
    color: ${colors.white};
    font-weight: bold;
    
    &:hover {                                        
      background: ${colors.blue};                    
    }                                                     
`);