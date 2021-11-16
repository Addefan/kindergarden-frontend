import styled, { css } from 'styled-components';

export const KidInfoWrapper = styled.div`
  display: flex;
  align-items: center;
  height: 8rem;
  width: 100%;
  margin-top: 1rem;
`;

export const InfoWrapper = styled.div`
  margin-left: 1rem;
  display: flex;
  flex-direction: column;
`;

export const KidName = styled.div`
  font-size: 2rem;
  font-weight: bold;
`;

export const KidDate = styled.span(
  ({ theme: { colors } }) => css`
    color: ${colors.grey98};
    font-size: 1rem;
  `,
);

export const StyledImage = styled.img`
  min-width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
`;

export const StyledImageWrapper = styled.div(
  ({ styles, theme }) => css`
    position: relative;
    display: inline-block;
    width: 7rem;
    height: 7rem;
    font-size: 0;
    border-radius: 50%;
    overflow: hidden;

    ${styles && styles(theme)}
  `,
);