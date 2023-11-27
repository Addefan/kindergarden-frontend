import React, { useEffect, useState } from 'react';
import { Dropdown, ButtonGroup } from 'react-bootstrap';
import theme from 'public/styles/theme';
import { ColumnItem, menuItemStyle, menuStyle, menuDeleteColorStyle } from './styled';

const TableItem = ({ i, data, setData, value, levelNumber, item, color, setColor, currentColor, isColored, isStarted })  => {
  const [isColor, setIsColor] = useState(false);

  // set 1 at the filled square index
  const set = () => {
    if(color !== '') {
      const initialData = [];
      Object.assign(initialData, data)
      const val = data[levelNumber].columns[item].value.split('');
      val[i] = 1;
      initialData[levelNumber].columns[item].value = val.join('');
      setData(initialData);
    }
  }

  useEffect(() => {
    if(value === '1') setIsColor(true);
  }, [value]);



  return(
  <ColumnItem  color={isColor ? color : isColored ? currentColor : ''}>
    <Dropdown as={ButtonGroup}>
      <Dropdown.Toggle id="dropdown-split-basic" />

      <Dropdown.Menu style={menuStyle}>
        <Dropdown.Item onClick={() => {if (!isStarted) return; set(); setColor('')}} style={menuDeleteColorStyle}>X</Dropdown.Item>
        <Dropdown.Item onClick={() => {if (!isStarted) return; set(); setColor(theme.colors.color1)}} style={menuItemStyle(theme.colors.color1)} />
        <Dropdown.Item onClick={() => {if (!isStarted) return; set(); setColor(theme.colors.color2)}} style={menuItemStyle(theme.colors.color2)} />
        <Dropdown.Item onClick={() => {if (!isStarted) return; set(); setColor(theme.colors.color3)}} style={menuItemStyle(theme.colors.color3)} />
        <Dropdown.Item onClick={() => {if (!isStarted) return; set(); setColor(theme.colors.color4)}} style={menuItemStyle(theme.colors.color4)} />
      </Dropdown.Menu>
    </Dropdown>
  </ColumnItem>
)
}

export default TableItem;