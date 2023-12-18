import styled, { css } from "styled-components";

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
    text-align: center;
  `
);
export const CheckBox = styled.div(
  ({ theme: { colors } }) => css`
    color: ${colors.darkBlue};
  `
);

export const CalendarStyle = styled.div`
  .fc-view {
    overflow-x: auto;
  }

  .fc-view > table {
    min-width: 100%;
    width: 1000px;
  }

  .fc-time-grid .fc-slats {
    z-index: 4;
    pointer-events: none;
  }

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
