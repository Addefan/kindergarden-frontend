import { useEffect } from "react";
import moment from "moment";
import { ButtonGroup, OverlayTrigger } from "react-bootstrap";
import { LevelButton, Tooltip, Wrapper } from "@/components/vbmapp/level_switcher/styled.js";

const levelButtons = [
  { name: 0, label: "Уровень 1" },
  { name: 1, label: "Уровень 2" },
  { name: 2, label: "Уровень 3" },
  { name: "res", label: "Результат" },
];

const LevelSwitcher = ({ activeLevel, setActiveLevel, vbmapps, setCurrentDate, isStarting: isStarted }) => {
  useEffect(() => {
    if (isStarted) setCurrentDate(null);
  }, [isStarted, setCurrentDate]);

  const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      Чтобы посмотреть предыдущие результаты, завершите тестирование
    </Tooltip>
  );

  return (
    <Wrapper>
      <ButtonGroup aria-label="Basic example">
        {levelButtons.map(({ name, label }) => (
          <LevelButton onClick={() => setActiveLevel(name)} key={name} $isActive={activeLevel === name}>
            {label}
          </LevelButton>
        ))}
      </ButtonGroup>
      <div style={{ position: "relative", zIndex: 10000 }}>
        {isStarted && (
          <OverlayTrigger placement="right" delay={{ show: 250, hide: 400 }} overlay={renderTooltip}>
            <div
              style={{
                position: "absolute",
                top: "0",
                left: "0",
                width: "100%",
                height: "100%",
                cursor: "not-allowed",
                zIndex: 2,
              }}
            />
          </OverlayTrigger>
        )}
        <select
          disabled={isStarted}
          className="form-select"
          id="group"
          onChange={(item) =>
            item.target.value === "Выберите дату" ? setCurrentDate(null) : setCurrentDate(item.target.value)
          }
        >
          <option value={undefined}>Выберите дату</option>
          {Object.values(vbmapps).map(({ test_date, id }) => {
            const date = moment(new Date(test_date)).format("DD.MM.YYYY");
            return (
              <option value={id} key={id}>
                {date}
              </option>
            );
          })}
        </select>
      </div>
    </Wrapper>
  );
};

export default LevelSwitcher;
