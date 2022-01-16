import styled, { css } from 'styled-components';

export const RoleButton = styled.div(
    ({ theme: { colors } }) => css`
        width: 30rem;
        background: ${colors.blue};
        color: ${colors.white};
        font-size: 18px;
        font-weight: 500;
        border: 1px solid ${colors.blue};
        border-radius: 0.6rem;
        padding: 1rem;
        cursor: pointer;
        margin-bottom: 3rem;
        
        &:hover {
          background: ${colors.darkBlue};
        }
  `)
  