import React, { useEffect, useState } from "react";
import theme from "@/assets/theme.js";
import moment from "moment";

import { useCreateVbmappInfo, useSaveColor, useSaveVbmappData } from "hooks/action/vbmapp";
import { useVbMappChild, useVbMappData } from "hooks/state/vbmapp";


import LevelSwitcher from "../components/LevelSwitcher";
import VbMappTable from "../components/VbMappTable/VbMappTable";
import ResultTables from "../components/ResultTables/ResultTables";
import { StartEndButton } from "../components/LeftUserInfo/styled";
import { isObjectEmpty } from "../../../../utils/objects";
import Loader from "@/components/UI/loader/Loader.jsx";
import levelTableConfig from "@/utils/levelTableConfig.js";
import { getVbmappChildApi, getVbmappDataApi } from "@/api/state/vbmapp.js";
import { useLoaderAndErrors } from "@/hooks/api.js";

const Vbmapp = ({ id }) => {
  const [data, setData] = useState(levelTableConfig);
  const [color, setColor] = useState(theme.colors.color1);
  const [dataWithColors, setDataWithColors] = useState([]);
  const [currentDate, setCurrentDate] = useState(null);

  const [activeLevel, setActiveLevel] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [currentVbMapp, setCurrentVbMapp] = useState(null);

  const [child, setChild] = useState({});
  const [getVbmappChild, isVbmappChildLoading] = useLoaderAndErrors(getVbmappChildApi);
  useEffect(() => {
    if (!id) {
      return;
    }
    (async () => {
      const data = await getVbmappChild({ id });
      setChild(data);
    })();
  }, []);

  const [vbmappData, setVbmappData] = useState({});
  const [vbmapps, setVbmapps] = useState({});
  const [getVbmappData, isVbmappDataLoading] = useLoaderAndErrors(getVbmappDataApi);
  useEffect(() => {
    if (!id) {
      return;
    }
    (async () => {
      const [data, infoData] = await getVbmappData({ child_id: id, id: currentDate });
      setVbmappData(data);
      setVbmapps(infoData);
    })();
  }, []);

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
      {activeLevel === "res" ? (
        <ResultTables child={child} vbmapps={optionState} />
      ) : loading || isVbmappDataLoading ? (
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

export default Vbmapp;
