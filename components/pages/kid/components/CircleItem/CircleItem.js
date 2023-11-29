import React, { useState } from 'react';
import { Dropdown, ButtonGroup } from 'react-bootstrap';
import theme from 'public/styles/theme';
import { Circle, CircleWrapper, menuItemStyle, menuStyle, menuDeleteColorStyle } from '../TableItem/styled';

const CircleItem = ({isStarted})  => {
  const [color, setColor] = useState('');
  const handleCircleItemClick = (color) => {
    if (!isStarted) {
      return;
    }
    setColor(color);
  }

  return(
    <CircleWrapper>
      <Circle color={color}>
        <Dropdown as={ButtonGroup}>
          <Dropdown.Toggle id="dropdown-split-basic" />
          <Dropdown.Menu style={menuStyle}>
            <Dropdown.Item onClick={() => handleCircleItemClick("")} style={menuDeleteColorStyle}>X</Dropdown.Item>
            {[theme.colors.color1, theme.colors.color2, theme.colors.color3, theme.colors.color4].map((color) =>
              <Dropdown.Item onClick={() => handleCircleItemClick(color)} style={menuItemStyle(color)}/>
            )}
          </Dropdown.Menu>
        </Dropdown>
      </Circle>
    </CircleWrapper>
  )
}

export default CircleItem;