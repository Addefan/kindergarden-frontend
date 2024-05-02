import { useEffect, useState } from "react";
import theme from "@/assets/theme.js";
import moment from "moment";

import LevelSwitcher from "@/components/vbmapp/level_switcher/LevelSwitcher.jsx";
import VbmappTable from "@/components/vbmapp/vbmapp_table/VbmappTable.jsx";
import ResultTables from "@/components/vbmapp/result_tables/ResultTables.jsx";
import { StartEndButton } from "@/components/vbmapp/styled.js";

import Loader from "@/components/UI/loader/Loader.jsx";
import levelTableConfig from "@/utils/levelTableConfig.js";
import { getVbmappChildApi, getVbmappDataApi } from "@/api/state/vbmapp.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { createVbmappInfoApi, saveColorApi, saveVbmappDataApi } from "@/api/action/vbmapp.js";
import { isObjectEmpty } from "@/services/objects.js";

const Vbmapp = ({ id }) => {
  const [data, setData] = useState(levelTableConfig);
  const [color, setColor] = useState(theme.colors.color1);
  const [dataWithColors, setDataWithColors] = useState([]);
  const [currentDate, setCurrentDate] = useState(null);

  const [activeLevel, setActiveLevel] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [currentVbmapp, setCurrentVbmapp] = useState(null);

  const [child, setChild] = useState({});
  const [getVbmappChild] = useLoaderAndErrors(getVbmappChildApi);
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
      setVbmappData(infoData);
      setVbmapps(data);
    })();
  }, []);

  const [optionState, setOptionState] = useState({});

  useEffect(() => {
    if (Object.values(vbmapps).length > 1) setOptionState(vbmapps);
  }, [vbmapps]);

  const onSubmit = (i) => {
    setIsStarted(!isStarted);
    setCurrentVbmapp(i);
  };

  const [ createVbmappInfo ] = useLoaderAndErrors(createVbmappInfoApi);
  const [ saveVbmappData ] = useLoaderAndErrors(saveVbmappDataApi);
  const [ saveColor ] = useLoaderAndErrors(saveColorApi);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  }, [activeLevel]);

  useEffect(() => {
    if (!isObjectEmpty(vbmappData) && !isObjectEmpty(vbmapps)) {
      let newData = {};
      Object.keys(vbmappData).forEach((levelItem) => {
        console.log();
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

  const onSubmitAnswer = async () => {
    await saveVbmappData({ data, vbmapp: currentVbmapp?.id });
    onSubmit(null);
    await saveColor({ color, vbmapp: currentVbmapp });
  };

  return (
    <>
      {activeLevel === "res" ? (
        <ResultTables child={child} vbmapps={optionState} />
      ) : loading || isVbmappDataLoading ? (
        <Loader />
      ) : (
        <VbmappTable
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
          onClick={async () => {
            const vbmapp = await createVbmappInfo({ child_id: id, color: "#965EBC", age: moment().diff(child?.birthdate, "years") })
            onSubmit(vbmapp);
          }}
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
