import React, { useState } from 'react';
import { Dropdown, ButtonGroup } from 'react-bootstrap';
import theme from 'public/styles/theme';
import { Circle, CircleWrapper, menuItemStyle, menuStyle, menuDeleteColorStyle } from '../TableItem/styled';

const CircleItem = ({isStarted})  => {
  const [color, setColor] = useState('');

  return(
    <CircleWrapper>
      <Circle color={color}>
        <Dropdown as={ButtonGroup}>
          <Dropdown.Toggle id="dropdown-split-basic" />

          <Dropdown.Menu style={menuStyle}>
            <Dropdown.Item onClick={() => {if (!isStarted) return; setColor('')}} style={menuDeleteColorStyle}>x</Dropdown.Item>
            <Dropdown.Item onClick={() => {if (!isStarted) return; setColor(theme.colors.color1)}} style={menuItemStyle(theme.colors.color1)} />
            <Dropdown.Item onClick={() => {if (!isStarted) return; setColor(theme.colors.color2)}} style={menuItemStyle(theme.colors.color2)} />
            <Dropdown.Item onClick={() => {if (!isStarted) return; setColor(theme.colors.color3)}} style={menuItemStyle(theme.colors.color3)} />
            <Dropdown.Item onClick={() => {if (!isStarted) return; setColor(theme.colors.color4)}} style={menuItemStyle(theme.colors.color4)} />
          </Dropdown.Menu>
        </Dropdown>
      </Circle>
    </CircleWrapper>
  )
}

export default CircleItem;