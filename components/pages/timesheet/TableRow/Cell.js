import React from 'react';
import { contextMenuApi } from '../ContextMenu';
import { StyledCell } from '../styled';

const Cell = () => {
    const props = 'attended';

    const getStatus = () => {
        let status = '';
        
        switch(props) {
            case 'attended': {
                status = '+';
                break;
            }
            case 'dayOff': {
                status = 'Б';
                break;
            }
            case 'disrespectful': {
                status = 'НП';
                break;
            }
            case 'respectfully': {
                status = 'УП';
                break;
            }
            default: {
                return status;
            }
        }
        return status;
    };

    const onCellClick = (ev) => {
        contextMenuApi.show(ev);
    }

    return (
        <StyledCell className="cell" onClick={onCellClick}>
            {getStatus()}
        </StyledCell>
    )
}

export default Cell;