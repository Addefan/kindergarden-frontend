import React, { useEffect, useState } from "react";
import LevelTableConfig from "config/LevelTableConfig";
import theme from "public/styles/theme";
import moment from "moment";

import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";

import { useCreateVbmappInfo, useSaveColor, useSaveVbmappData } from "hooks/action/vbmapp";
import { useVbMappChild, useVbMappData } from "hooks/state/vbmapp";

import Header from "components/shared/moleculs/Header";
import Loader from "components/shared/atoms/Loader";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";

import LevelSwitcher from "../components/LevelSwitcher";
import VbMappTable from "../components/VbMappTable/VbMappTable";
import ResultTables from "../components/ResultTables/ResultTables";
import { MainContent, StartEndButton } from "../components/LeftUserInfo/styled";
import { isObjectEmpty } from "../../../../utils/objects";

const VbMapp = ({ query }) => {
  const { id } = query;
  const [data, setData] = useState(LevelTableConfig);
  const [color, setColor] = useState(theme.colors.color1);
  const [dataWithColors, setDataWithColors] = useState([]);
  const [currentDate, setCurrentDate] = useState(null);

  const [activeLevel, setActiveLevel] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [currentVbMapp, setCurrentVbMapp] = useState(null);

  const { child } = useVbMappChild({ id });
  const { vbmappData, vbmapps, isLoading } = useVbMappData({ child_id: id, id: currentDate });

  const [optionState, setOptionState] = useState({});

  useEffect(() => {
    if (Object.values(vbmapps).length > 1) setOptionState(vbmapps);
  }, [vbmapps]);

  const onSubmit = (i) => {
    setIsStarted(!isStarted);
    setCurrentVbMapp(i);
  };

  const { createVbMappInfo } = useCreateVbmappInfo({ onSubmit });
  const { saveVbmappData } = useSaveVbmappData({ onSubmit });
  const { saveColor } = useSaveColor();

  useEffect(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  }, [activeLevel]);

  useEffect(() => {
    if (!isObjectEmpty(vbmappData) && !isObjectEmpty(vbmapps)) {
      let newData = {};
      Object.keys(vbmappData).forEach((levelItem) => {
        newData = {
          ...newData,
          [levelItem]: vbmappData[levelItem].reverse().map((item) => ({
            ...item,
            color: vbmapps[Object.keys(vbmapps).find((i) => vbmapps[i].id === item.vbmapp)]?.color,
          })),
        };
      });
      setDataWithColors(newData);
    }
  }, [vbmappData, vbmapps]);

  const onSubmitAnswer = () => {
    saveVbmappData({ data, vbmapp: currentVbMapp?.id });
    saveColor({ color, vbmapp: currentVbMapp });
  };

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          {activeLevel === "res" ? (
            <ResultTables child={child} vbmapps={optionState} />
          ) : loading || isLoading ? (
            <Loader />
          ) : (
            <VbMappTable
              vbmappData={dataWithColors[`level${activeLevel + 1}`]}
              data={data}
              setData={setData}
              color={color}
              setColor={setColor}
              levelNumber={activeLevel}
              level={data[activeLevel]}
              isStarted={isStarted}
            />
          )}
          {!isStarted && activeLevel !== "res" ? (
            <StartEndButton
              onClick={() =>
                createVbMappInfo({ child_id: id, color: "#965EBC", age: moment().diff(child?.birthdate, "years") })
              }
              type="submit"
            >
              Начать тестирование
            </StartEndButton>
          ) : (
            activeLevel !== "res" && (
              <StartEndButton onClick={onSubmitAnswer} type="submit">
                Завершить тестирование
              </StartEndButton>
            )
          )}
        </MainContent>
      </MainWrapper>
      <LevelSwitcher
        isStarted={isStarted}
        setCurrentDate={setCurrentDate}
        vbmapps={optionState}
        activeLevel={activeLevel}
        setActiveLevel={setActiveLevel}
      />
    </>
  );
};

export default withRoutesRules(withAuthSecurity(VbMapp));
