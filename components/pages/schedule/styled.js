import styled, {css} from "styled-components";

export const EditButton = styled.button(
  ({ theme: { colors } }) => css`
    right: 12rem;
    top: 7.5rem;
    background: transparent;
    border: 2px solid ${colors.darkBlue};
    color: ${colors.darkBlue};
    border-radius: 4px;
    padding: 0.5rem 1rem;
    width: 11rem;
    margin-bottom: 1.5rem;
    text-align: center;
`);

export const CalendarStyle = styled.div`
.fc-event-title {
  margin: 1px;
  padding: 1px;
  white-space: normal;
}

.fc-h-event .fc-event-main-frame {
    display: block;
}

.fc-direction-ltr .fc-toolbar > * > :not(:first-child) {
    margin-left: 0rem;
}

.fc-today-button {
    margin-right: 0.75rem;
}
`;

