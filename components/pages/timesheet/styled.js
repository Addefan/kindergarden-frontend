import styled from 'styled-components';

export const StyledCell = styled.td`
`;

export const ContextMenuWrapper = styled.div`
    position: fixed;
    ${({ transformY, y }) => `${transformY ? 'bottom' : 'top'}: ${y}px;`}
    left: ${({ left }) => left}px;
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