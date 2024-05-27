import { useEffect, useState } from "react";
import { ButtonGroup, Dropdown } from "react-bootstrap";
import theme from "@/assets/theme.js";
import {
  ColumnItem,
  menuDeleteColorStyle,
  menuItemStyle,
  menuStyle,
} from "@/components/vbmapp/vbmapp_table/table_item/styled.js";

const TableItem = ({
  i,
  data,
  setData,
  value,
  levelNumber,
  item,
  color,
  setColor,
  currentColor,
  isColored,
  isStarted,
}) => {
  const [isColor, setIsColor] = useState(false);

  // set 1 at the filled square index
  const set = () => {
    if (color !== "") {
      const initialData = [];
      Object.assign(initialData, data);
      const val = data[levelNumber].columns[item].value.split("");
      val[i] = 1;
      initialData[levelNumber].columns[item].value = val.join("");
      setData(initialData);
    }
  };

  const handleTableItemClick = (themeColor) => {
    if (!isStarted) {
      return;
    }
    set();
    setColor(themeColor);
  };

  useEffect(() => {
    if (value === "1") setIsColor(true);
  }, [value]);

  return (
    <ColumnItem color={isColor ? color : isColored ? currentColor : ""}>
      <Dropdown as={ButtonGroup}>
        <Dropdown.Toggle id="dropdown-split-basic" />

        <Dropdown.Menu style={menuStyle}>
          <Dropdown.Item onClick={() => handleTableItemClick("")} style={menuDeleteColorStyle}>
            X
          </Dropdown.Item>
          {[theme.colors.color1, theme.colors.color2, theme.colors.color3, theme.colors.color4].map((themeColor) => (
            <Dropdown.Item
              key={themeColor}
              onClick={() => handleTableItemClick(themeColor)}
              style={menuItemStyle(themeColor)}
            />
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </ColumnItem>
  );
};

export default TableItem;
