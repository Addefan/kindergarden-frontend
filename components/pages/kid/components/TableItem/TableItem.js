import React, { useState } from 'react';
import { Dropdown, ButtonGroup } from 'react-bootstrap';
import theme from 'public/styles/theme';
import { ColumnItem, menuItemStyle, menuStyle } from './styled';

const TableItem = ()  => {
  const [color, setColor] = useState('');

  return(
    <ColumnItem color={color}>
      <Dropdown as={ButtonGroup}>
        <Dropdown.Toggle id="dropdown-split-basic" />

        <Dropdown.Menu style={menuStyle}>
          <Dropdown.Item onClick={() => setColor(theme.colors.color1)} style={menuItemStyle(theme.colors.color1)} />
          <Dropdown.Item onClick={() => setColor(theme.colors.color2)} style={menuItemStyle(theme.colors.color2)} />
          <Dropdown.Item onClick={() => setColor(theme.colors.color3)} style={menuItemStyle(theme.colors.color3)} />
          <Dropdown.Item onClick={() => setColor(theme.colors.color4)} style={menuItemStyle(theme.colors.color4)} />
        </Dropdown.Menu>
      </Dropdown>
    </ColumnItem>
  )
}

export default TableItem;