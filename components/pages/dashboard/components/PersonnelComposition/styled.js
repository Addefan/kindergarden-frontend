import styled, { css } from 'styled-components';

export const Title = styled.h3`
  font-weight: bold;
`

export const ItemWrapper = styled.div(
  ({ theme: { colors } }) => css`
    border: 2px solid ${colors.darkBlue};
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.5rem;
`)

export const Count = styled.div`
  font-weight: bold;
  font-size: 1.5rem;
`

export const Name = styled.div`
  text-transform: uppercase;
  font-size: 0.75rem;
`

export const PersonnelWrapper = styled.div`
  display: flex;
  column-gap: 0.5rem;
`

export const Wrapper = styled.div`
  margin-top: 1rem;
`