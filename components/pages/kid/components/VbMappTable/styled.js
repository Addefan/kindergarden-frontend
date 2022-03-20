import styled, { css } from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  overflow: auto;
  max-width: 95%;
`
    

export const Column = styled.div(
  ({ theme: { colors } }) => css`
    height: 100%;
    flex: 1;
    margin-right: 0.5rem;
    min-width: 7rem;
    box-shadow: 3px 3px 5px  ${colors.lightBlue};
`)

export const ColumnItem = styled.div(
  ({ theme: { colors } }) => css`
    border: 1px solid ${colors.vbBlue};
    height: 3.5rem;
    max-height: 3.5rem;
    text-overflow: ellipsis;
    text-align: center;
    padding: 0.5rem;
    
    &:first-child {
      background: ${colors.vbBlue};
      margin-bottom: 1rem;  
      height: 5rem;
      max-height: 5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      box-shadow: 3px 3px 8px  ${colors.lightBlue};
    }

    &:nth-child(even) {
      border-bottom-style:  none;
    }

    &:nth-child(odd) {
      border-top: none;
    }
`)

