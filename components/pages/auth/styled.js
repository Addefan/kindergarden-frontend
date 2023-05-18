import styled, { css } from 'styled-components';

export const AuthWrapper = styled.div(
  ({ theme: { colors } }) => css`
    background: ${colors.blue};
    height: 100vh;
    padding: 50px 0;
    overflow: auto;
    position: relative;
`)