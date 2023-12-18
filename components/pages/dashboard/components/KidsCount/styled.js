import styled, { css } from "styled-components";
import { ReactComponent as Kids } from "public/image/group.svg";
import { ReactComponent as Pill } from "public/image/pill.svg";
import { ReactComponent as Children } from "public/image/childrens.svg";

export const KidsIcon = styled(Kids)`
  width: 3.5rem;
  height: 3.5rem;
  margin-bottom: 0.5rem;
`;

export const PillIcon = styled(Pill)`
  width: 2.5rem;
  height: 2.5rem;
  margin-bottom: 0.5rem;
`;

export const PlayingChildrenIcon = styled(Kids)`
  width: 2.5rem;
  height: 2.5rem;
  margin-bottom: 0.5rem;
`;

export const ChildrenIcon = styled(Children)`
  width: 3.5rem;
  height: 3.5rem;
  margin-bottom: 0.5rem;
`;

export const Wrapper = styled.div`
  width: 16rem;
  display: inline-flex;
  flex-wrap: wrap;
  column-gap: 0.5rem;
  margin-top: 1rem;
  row-gap: 0.5rem;
`;

export const KidsWrapper = styled.div(
  ({ theme: { colors } }) => css`
    display: inline-flex;
    width: 7.5rem;
    box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
    background: ${colors.white};
    padding: 2rem 0.5rem;
    flex-direction: column;
    align-items: center;
    border-radius: 0.6rem;
  `
);

export const KidsNumber = styled.div(
  ({ theme: { colors } }) => css`
    font-size: 2rem;
    font-weight: bold;
    color: ${colors.darkBlue};
  `
);

export const KidsTitle = styled.div`
  font-size: 0.75rem;
  font-weight: bold;
  text-transform: uppercase;
`;
