import styled, { css } from 'styled-components';

export const FormWrapper = styled.div(
  ({ theme: { colors } }) => css`
    background: ${colors.white};
    padding: 4rem;
    border-radius: 0.6rem;
    width: 30rem;
    max-height: 50rem;
    margin: 0 auto;
    display: flex;
    justify-content: center;
    flex-direction: column;

    form {
      height: 100%;
      overflow: scroll;
    }
    
    h3 {
      font-size: 1.5rem;
      font-weight: bold;
      margin-bottom: 1rem;
    }
    
    button {
      background: ${colors.blue};
      margin-top: 1rem;
      padding: 0.7rem;
      border: 1px solid ${colors.blue};
      
      &:hover {
        background: ${colors.darkBlue};
      }
    }
    
    .error-message {
      color: ${colors.red};
    }
    
    .error {
      border: 1px solid ${colors.red};
    }

    .radio {
      padding-left: 10px;
    }
`)

export const AuthLink = styled.span(
  ({ theme: { colors } }) => css`
    color: ${colors.blue};
    cursor: pointer;
    
    &:hover {
      text-decoration: underline;
    }
`)