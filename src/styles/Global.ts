import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 100%; /* 1rem = 16px */
  }
body {
  font-family: ${({ theme }) => theme.font.body};
  font-size: ${({ theme }) => theme.fontSize.body};
  color: ${({ theme }) => theme.color.text};
  background-color: ${({ theme }) => theme.color.background};
}

h1, h2, h3, h4 {
  font-family: ${({ theme }) => theme.font.heading};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
}

  h1 { font-size: ${({ theme }) => theme.fontSize.h1}; }
  h2 { font-size: ${({ theme }) => theme.fontSize.h2}; }
  h3 { font-size: ${({ theme }) => theme.fontSize.h3}; }
  h4 { font-size: ${({ theme }) => theme.fontSize.h4}; }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
  }

  img {
    display: block;
    max-width: 100%;
  }



`;
