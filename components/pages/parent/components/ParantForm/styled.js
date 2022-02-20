import styled, { css } from 'styled-components';

export const FormWrapper = styled.div(
  ({ theme: { colors } }) => css`
    background: ${colors.white};
    padding: 0 3rem;
    border-radius: 0.6rem;
    width: 30rem;
    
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
  `)

export const Title = styled.h4`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  padding-left: 2rem;
`