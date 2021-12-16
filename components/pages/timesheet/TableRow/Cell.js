import React, { useState } from 'react';
import { StyledCell } from '../styled';

const Cell = () => {

    const [prop, setProp] = useState('');

    const getStatus = () => {
        let status = '';
        
        switch(prop) {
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

    const setStatus = () => {
        switch(prop) {
            case '': {
                setProp('attended');
                break;
            }
            case 'attended': {
                setProp('dayOff');
                break;
            }
            case 'dayOff': {
                setProp('disrespectful');
                break;
            }
            case 'disrespectful': {
                setProp('respectfully');
                break;
            }
            case 'respectfully':{
                setProp('');
                break;
            }
            default: {
                setProp('');
            }
        } 
    }

    return (
        <>
            <StyledCell className="cell" onClick={() => setStatus()}>
                {getStatus()}
            </StyledCell>
        </>
    )
}

export default Cell;