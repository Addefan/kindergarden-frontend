import styled, { css } from 'styled-components';

export const Wrapper = styled.div(
  ({ theme: { colors } }) => css`
    position: sticky;
    bottom: 0;
    padding-left: 15rem;
    background: ${colors.darkBlue};
    display: flex;
    align-items: center;
    
    .form-select {
      width: 15rem;
      margin-left: 1rem;
      pointer-events: all;
    }
    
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

export const Tooltip = styled.div(
  ({ theme: { colors } }) => css`                                                                      
    width: 20rem;
    border-radius: 5px;
    margin-left: 1rem;
    padding: 0.5rem;
    color: ${colors.darkBlue};    
    background: ${colors.white};
    
`);