import styled from "styled-components";

export const Title = styled.h2`
  margin-top: 1.5rem;
`;

export const PassedTest = styled.div`
  white-space: pre-wrap;
  padding-left: 5%;
`;

export const Polar = styled.div`
  height: 400px;
  width: 400px;
  @media (min-width: 768px) {
    height: 90%;
    width: 90%;
  }
  @media (min-width: 1024px) {
    height: 700px;
    width: 700px;
  }
`;

export const ChildInfoContainer = styled.div`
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
