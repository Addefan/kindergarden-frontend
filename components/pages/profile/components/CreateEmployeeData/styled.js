import styled, {css} from "styled-components";

export const FormWrapper = styled.div(
  ({ theme: { colors } }) => css`
    background: ${colors.white};
    border-radius: 0.6rem;
    
    @media screen and (max-width: 700px) {
        max-width: 50rem;
        padding: 2rem;
  
        @media screen and (max-width: 520px) {
            margin-right: 0rem;
            max-width: 60rem;
            padding: 0rem;
       
        } 
        @media screen and (min-width: 520px) {
            padding: 2rem;
            
        }
    } 
    @media screen and (min-width: 700px) {
        padding: 4rem;
        max-width: 30rem;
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

    .go-back {
      color: ${colors.darkBlue};
      cursor: pointer;
    }
`)