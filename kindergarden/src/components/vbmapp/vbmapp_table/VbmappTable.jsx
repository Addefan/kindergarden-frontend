import { Column, ColumnItem, Wrapper } from "@/components/vbmapp/vbmapp_table/styled.js";
import TableItem from "@/components/vbmapp/vbmapp_table/table_item/TableItem.jsx";
import { CircleItems } from "@/components/vbmapp/vbmapp_table/table_item/styled.js";
import CircleItem from "@/components/vbmapp/vbmapp_table/circle_item/CircleItem.jsx";

const count = [5, " ", 4, " ", 3, " ", 2, " ", 1, " "];

const VbmappTable = ({ level, data, setData, levelNumber, color, setColor, vbmappData, isStarted }) => (
  <Wrapper>
    <Column className="first">
      <ColumnItem> </ColumnItem>
      {level.id === 4
        ? [3, 2, 1].map((i) =>
            count.map((item, index) => (
              <ColumnItem key={index}> {item === " " ? " " : `${(i - 1) * 5 + item}-M`} </ColumnItem>
            ))
          )
        : count.map((item, index) => (
            <ColumnItem key={index}> {item === " " ? " " : `${(level.id - 1) * 5 + item}-M`} </ColumnItem>
          ))}
    </Column>
    {Object.keys(level.columns).map((item) => (
      <Column key={item}>
        <ColumnItem> {level.columns[item].name} </ColumnItem>
        {level.columns[item].value.split("").map((val, i) => {
          let currentColor;
          let isColored;

          if (vbmappData) {
            vbmappData.forEach((vbData) => {
              const value = vbData[item].toString(2).padStart(10, "0").split("");
              if (value[i] === "1") {
                currentColor = vbData.color;
                isColored = true;
              }
            });
          }
          return (
            <TableItem
              currentColor={currentColor}
              isColored={isColored}
              color={color}
              setData={setData}
              setColor={setColor}
              data={data}
              levelNumber={levelNumber}
              value={val}
              item={item}
              key={i}
              i={i}
              isStarted={isStarted}
            />
          );
        })}
        <CircleItems>
          <CircleItem isStarted={isStarted} />
          <CircleItem isStarted={isStarted} />
          <CircleItem isStarted={isStarted} />
          <CircleItem isStarted={isStarted} />
        </CircleItems>
      </Column>
    ))}
  </Wrapper>
);

export default VbmappTable;
