import styled, { css } from 'styled-components';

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
    
`)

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
    
`)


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

// TODO move to shared, после этого удалить компонент, если он не используется больше нигде
export const MainContent = styled.div`
  flex-grow: 1;

  .timesheets-list-item {
    margin-top: 1.5rem;
    font-size: 1.5rem;
    cursor: pointer;
  }

  td {
    text-align: center;
    align-items: center;
    padding: 0;
  }

  tr {
    height: 25px;
    padding: 0;
  }
  
  .table-name {
    text-align: left;
  }
  
  .days {
    table {
      width: 100%;
    }
    td {
      width: 25px;
      height: 25px;
      text-align: center;
      align-items: center;
    }
    .cell {
      width: 25px;
      height: 25px;
      border: 1px solid black;
      :hover {
        cursor: pointer;
        background-color: gray;
      }
    }
  }
  
  @media screen and (max-width: 415px) {
      max-width: calc(100% - 8rem);
      margin: 0 1.5rem;
  }
  
  @media screen and (min-width: 415px) {
      max-width: calc(100% - 14rem);
      margin: 0 3rem;
  }
  
  @media screen and (max-width: 360px) {
      max-width: calc(100% - 6rem);
      margin: 0 0rem;
  }
`


