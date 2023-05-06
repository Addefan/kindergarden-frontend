import styled, { css } from 'styled-components';
import theme from "../../../../../public/styles/theme";

export const ColumnItem = styled.div(
  ({ theme: { colors }, color }) => css`
    border: 1px solid ${color || colors.vbBlue};
    background: ${color};
    height: 3.5rem;
    max-height: 3.5rem;
    text-overflow: ellipsis;
    text-align: center;
    padding: 0.5rem;
    cursor: pointer;
    
    &:nth-child(even) {
      border-bottom-style:  dashed;
      border-top:  1.5px solid ${color || colors.vbBlue};
    }
    
    &:nth-child(odd) {
      border-top-style:  dashed;
    }
    
    &:first-child {
      border-top:  2.5px solid ${color || colors.vbBlue};;
    }

    &:last-child {
      border-bottom:  2.5px solid ${color || colors.vbBlue};;
    }
    
    .dropdown {
      width: 100%;
      height: 100%; 
    }
    
    #dropdown-split-basic {
      background: ${color || 'white'};
      border: none;
      box-shadow: none;
      
      &:after {
        display: none;
      }
    }
`);

export const CircleItems = styled.div`
  height: 3.5rem;
  max-height: 3.5rem;
  text-overflow: ellipsis;
  text-align: center;
  padding: 0.5rem;
  cursor: pointer;
  display: flex;
  column-gap: 0.3rem;
`;

export const CircleWrapper = styled.div`
  display: inline-block;
  //vertical-align: top;
  //width: 50%;
  //height: 100%;
`

export const Circle = styled.div(
  ({ theme: { colors }, color }) => css`
     border-radius: 50%;
     border: 1px solid ${colors.blue};
     background: ${color || 'none'} ;
    
    .dropdown {
      width: 1.2rem;
      //height: 100%;
    }

    #dropdown-split-basic {
      background: none;
      border: none;
      box-shadow: none;

      &:after {
        display: none;
      }
    }
`);


export const menuStyle = {
  minWidth: '4rem',
  padding: 0
}

export const menuItemStyle = (color) => ({
  background: color,
  height: '2rem',
  width: '4rem'
})

export const menuDeleteColorStyle = {
  background: theme.colors.color0,
  height: '2rem',
  width: '4rem',
  fontSize: '16px',
  color: theme.colors.white,
  textAlign: 'center',
}
