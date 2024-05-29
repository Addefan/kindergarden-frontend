import { useState } from "react";
import { ButtonGroup, Dropdown } from "react-bootstrap";
import theme from "@/assets/theme.js";
import {
  Circle,
  CircleWrapper,
  menuDeleteColorStyle,
  menuItemStyle,
  menuStyle,
} from "@/components/vbmapp/vbmapp_table/table_item/styled.js";

const CircleItem = ({ isStarted }) => {
  const [color, setColor] = useState("");
  const handleCircleItemClick = (themeColor) => {
    if (!isStarted) {
      return;
    }
    setColor(themeColor);
  };

  return (
    <CircleWrapper>
      <Circle color={color}>
        <Dropdown as={ButtonGroup}>
          <Dropdown.Toggle id="dropdown-split-basic" />
          <Dropdown.Menu style={menuStyle}>
            <Dropdown.Item onClick={() => handleCircleItemClick("")} style={menuDeleteColorStyle}>
              X
            </Dropdown.Item>
            {[theme.colors.color1, theme.colors.color2, theme.colors.color3, theme.colors.color4].map((themeColor) => (
              <Dropdown.Item
                key={themeColor}
                onClick={() => handleCircleItemClick(themeColor)}
                style={menuItemStyle(themeColor)}
              />
            ))}
          </Dropdown.Menu>
        </Dropdown>
      </Circle>
    </CircleWrapper>
  );
};

export default CircleItem;
