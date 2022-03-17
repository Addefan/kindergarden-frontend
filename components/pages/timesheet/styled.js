import { Button } from 'react-bootstrap';
import styled from 'styled-components';

export const StyledCell = styled.td`
    width: 25px;
    height: 25px;
    background-color: ${({ disabled }) => disabled ? 'gray' : 'inherit'};
`;

export const ContextMenuWrapper = styled.div`
    position: relative;
    bottom: 10px;
    left: -10px;
    min-width: 25px;
    background: #FFFFFF;
    box-sizing: border-box;
    box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.25);
    border-radius: 10px;
    z-index: 50;
`;

export const Menu = styled.div`
    min-width: 25px;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    border-radius: 3px;
    white-space: nowrap;
    padding: 3px 0;
`;

export const Action = styled.div`
    flex-shrink: 0;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 25px;
    max-width: 100%;
    color: black;
    font-weight: 400;
    font-size: 14px;
    line-height: 16px;
    box-sizing: border-box;
    padding: 3px;
    cursor: pointer;
    user-select: none;

    :hover {
        background-color: #f4f4f4;
    }
`;

export const SelectsWrapper = styled.div`
    display: flex;
    max-width: 300px;

    form {
        width: 100%;
        .react-datepicker__input-container input {
            display: block;
            width: 100%;
            color: #212529;
            padding: 6px 36px 6px 12px;
        }
    }   
`;

export const ConfirmButton = styled(Button)`
    margin-top: 24px;
`;
