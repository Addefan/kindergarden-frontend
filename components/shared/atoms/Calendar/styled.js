import styled, { css } from 'styled-components';

export const DatePickerWrapper = styled.div(
  ({ theme: { colors } }) => css`
    display: flex;
    position: relative;

    &.error input {
      border: 1px solid ${colors.red};
    }

    .react-datepicker-wrapper {
      width: 100%;
    }

    .react-datepicker {
      font-family: 'Proxima Nova Rg', Arial, sans-serif;
      &__input-container {
        width: 100%;
      }

      &-year-header {
        padding-bottom: 7px;
      }

      &__current-month {
        text-transform: capitalize;
      }

      &__header__dropdown {
        margin: 1rem 0 0.5rem;
      }

      &__month-dropdown-container {
        margin-right: 1rem;
      }

      select {
        background: transparent;
        text-transform: capitalize;
        padding: 0;
        margin: 0;
        border: 1px solid ${colors.blue};
        color: ${colors.blue};
      }

      .react-datepicker__month {
        &--keyboard-selected {
          background-color: transparent;
          color: ${colors.black};
        }

        &--selected {
          background-color: ${colors.blue};
        }

        .react-datepicker__day--today {
          color: ${colors.blue};
        }
      }

      .react-datepicker__month-text {
        line-height: 1.5rem;
      }
      
      .react-datepicker__day {
        line-height: 1.2rem;
      }

      &-popper {
        z-index: 4;
        .react-datepicker__day {
          &--keyboard-selected {
            background-color: transparent;
            color: ${colors.black};
          }

          &--selected {
            background-color: ${colors.blue};
          }
        }
      }

      &--time-only .react-datepicker__time-box {
        border-radius: 0;
      }

      &__time-container .react-datepicker__time .react-datepicker__time-box ul.react-datepicker__time-list {
        overflow-x: hidden;
        padding-bottom: 0.06rem;
        scroll-behavior: smooth;

        li.react-datepicker__time-list-item {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 1.87rem;
          padding: 0.3rem 0.2rem;
          margin-top: 0.3rem;

          &:first-child {
            margin-top: 0;
          }

          &--selected {
            background-color: ${colors.blue};
          }
        }

        &::-webkit-scrollbar {
          width: 0.3rem;
        }
      }
    }
  `,
);