import styled, { css } from 'styled-components';

export const FormWrapper = styled.div(
  ({ theme: { colors }, isSubmitting }) => css`
    background: ${colors.white};
    padding: 4rem;
    border-radius: 0.6rem;
    width: 30rem;
    margin: 0 auto;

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
      opacity: ${isSubmitting ? 0.5 : 1};
      
      &:hover {
        background: ${colors.darkBlue};
      }
    }
    
    input {
      background: ${isSubmitting ? colors.lightGray : colors.white};
    }
    
    .error-message {
      color: ${colors.red};
    }
    
    .error {
      border: 1px solid ${colors.red};
    }

    .go-back {
      color: ${colors.darkBlue};
      cursor: pointer;
    }

    &.roles { 
      display: flex;
      justify-content: center;
      flex-direction: column;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50% , -50% );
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