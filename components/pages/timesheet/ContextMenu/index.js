import React, { useEffect, useReducer, useCallback } from 'react';

import * as styled from '../styled';

 const WIDTH = 25;
 
 export const contextMenuApi = {
    show: null,
    hide: null,
};

const defaultState = {
    visible: false,
    left: 0,
    y: 0,
};

const initialState = () => ({
    ...defaultState,
});

const reducer = (state, action) => {
    switch (action.type) {
      case 'setState':
        return {
          ...state,
          ...action.fields,
        };
      default:
        return state;
    }
  };

 const ContextMenu = () => {
    const [state, dispatch] = useReducer(reducer, {}, initialState);

    const setState = (fields = {}) => {
        dispatch({
          type: 'setState',
          fields,
        });
    };

    const hide = useCallback((ev) => {
        if (ev) {
          ev.stopPropagation();
        }
        document.getElementById('main').removeEventListener('mousedown', hide, true);
        setState(defaultState);
    }, []);

    const show = useCallback((ev) => {
        console.log('SHOW');
        console.log(ev);
        const { clientX, clientY } = ev;
        const leftPosition = clientX + WIDTH > document.body.clientWidth ? clientX - WIDTH : clientX;
        let transformTop = false;
        let topPosition = clientY;
        if (clientY > document.body.clientHeight / 2) {
          transformTop = true;
          topPosition = document.body.clientHeight - clientY;
        }

        setState({
          visible: true,
          y: topPosition,
          left: leftPosition,
          transformY: transformTop,
        });
    
        document.getElementById('main').addEventListener('mousedown', hide, true);
      }, [hide]);
    
      useEffect(() => {
        contextMenuApi.show = show;
        contextMenuApi.hide = hide;
      }, [show, hide]);


    if (!state.visible) return null;

    const { left, y, transformY } = state;

    const changeStatus = (ev) => {
      const { status } = ev.currentTarget.dataset;
      console.log(status);
    }
    
    return (
    <styled.ContextMenuWrapper left={left} y={y} transformY={transformY}>
        <styled.Menu>
            <styled.Action data-status="attended" onClick={changeStatus}>
                +
            </styled.Action>
            <styled.Action data-status="dayOff" onClick={changeStatus}>
                Б
            </styled.Action>
            <styled.Action data-status="disrespectful" onClick={changeStatus}>
                НП
            </styled.Action>
            <styled.Action data-status="respectfully" onClick={changeStatus}>
                УП
            </styled.Action>
        </styled.Menu>
    </styled.ContextMenuWrapper>
    )
 }

 export default ContextMenu;