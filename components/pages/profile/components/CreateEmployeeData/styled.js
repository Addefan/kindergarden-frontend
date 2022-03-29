import styled, {css} from "styled-components";

export const FormWrapper = styled.div(
  ({ theme: { colors } }) => css`
    background: ${colors.white};
    padding: 4rem;
    border-radius: 0.6rem;
    max-width: 30rem;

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

    .go-back {
      color: ${colors.darkBlue};
      cursor: pointer;
    }
`)