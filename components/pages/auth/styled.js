import styled, { css } from 'styled-components';

export const AuthWrapper = styled.div(
  ({ theme: { colors } }) => css`
    background: ${colors.blue};
    height: 100vh;
    display: flex;
    justify-content: center;
    flex-direction: column;
    position: relative;
`)