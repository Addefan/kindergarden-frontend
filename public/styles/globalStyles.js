import { createGlobalStyle } from 'styled-components';

import theme from './theme';

const GlobalStyle = createGlobalStyle`

  * {
    box-sizing: border-box;
  }

  html,
  body {
    height: 100%;
  }

  html {
    text-size-adjust: 100%;
  }

  body {
    min-height: 100vh;
    margin: 0;
    padding: 0;
    color: ${({ theme }) => theme.colors.black};
    font-family: 'Proxima Nova Rg', Arial, sans-serif;
    font-weight: normal;
    font-style: normal;
  }

  :focus {
    outline: 0;
  }

  article, aside, details, figcaption, figure,
  footer, header, hgroup, menu, nav, section {
    display: block;
  }

  a, button {
    cursor: pointer;
  }

  a {
    text-decoration: none;
    transition: all .25s ease-in-out 0s;
    outline: none;
    color: ${({ theme }) => theme.colors.black};
  }

  ul, ol {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  h1 {
    margin: 0 0 0.825rem;
    font-size: 1.625rem;
  }

  h3 {
    font-size: 1.25rem;
  }

  #vg-tooltip-element {
    display: block;
    background: ${theme.colors.black};
    color: white;
    font-size: 0.8rem;
    font-family: 'Proxima Nova Rg',serif;
    opacity: 0.45;
    transform: translate(-50%, 20%);
  }
`;

export default GlobalStyle;
