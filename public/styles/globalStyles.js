import { createGlobalStyle } from "styled-components";

import theme from "./theme";

const GlobalStyle = createGlobalStyle`

  * {
    box-sizing: border-box;
  }

  html,
  body {
    height: 100%;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    color-adjust: exact;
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

  @page { size: landscape; }

  @media print {
    .btn-print,
    .input-group-search,
    .header {
      display: none;
    }
  }

  .text-danger {
    background-color: red;
    border: none;
  }

  .text-warning {
    background-color: orange;
    border: none;
  }

  .text-event {
    text-align: left;
    color: white;
    background-color: gray;
    border: none;
    cursor: default;
  }

  .text-hw {
    background-color: #99CC66;
    border: none;
  }
  
  .primary {
    background: #155fa0 !important;
    color: white;
  }
`;

export default GlobalStyle;
