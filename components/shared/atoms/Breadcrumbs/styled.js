import styled, { css } from 'styled-components';

export const BreadcrumbsNav = styled.nav`
  margin: 0 0 1.5rem;
`;

export const BreadcrumbLink = styled.a(
  ({ theme: { colors } }) => css`
    color: ${colors.gray};
    text-decoration: none;
    font-size: 1rem;
    line-height: 1.5;
    vertical-align: middle;
    margin: 0 1rem 0 0;
    border-radius: 5px;
    border: 1px solid ${colors.gray};
    padding: 0.6rem;

    &:not(:last-child)::after {
      display: inline-block;
      margin: 0 0.4rem;
      content: '/';
      color: ${colors.grey};
    }

    &:first-child::before {
      position: relative;
      display: inline-block;
      width: 0.7rem;
      height: 0.7rem;
      margin-right: 0.4rem;
      border-left: 2px solid ${colors.gray};
      border-bottom: 2px solid ${colors.gray};
      transform: rotate(45deg);
      content: '';
    }

    &:hover {
      text-decoration: underline;
      color: ${colors.gray};
    }
  `,
);
