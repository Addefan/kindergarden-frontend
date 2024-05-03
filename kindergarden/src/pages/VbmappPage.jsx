import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";

import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import Vbmapp from "@/components/vbmapp/Vbmapp.jsx";
import { useParams } from "react-router-dom";
import LevelSwitcher from "@/components/vbmapp/level_switcher/LevelSwitcher.jsx";
import { useState } from "react";

const VbmappPage = () => {
  const { id } = useParams();
  const [isStarted, setIsStarted] = useState(false);
  const [currentDate, setCurrentDate] = useState(null);
  const [optionState, setOptionState] = useState({});
  const [activeLevel, setActiveLevel] = useState(1);

  return (
    <>
      <MainWrapper>
        <MainContent>
          <Vbmapp
            id={id}
            isStarted={isStarted}
            setIsStarted={setIsStarted}
            currentDate={currentDate}
            optionState={optionState}
            setOptionState={setOptionState}
            activeLevel={activeLevel}
          />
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

export default withRoutesRules(withAuthSecurity(VbmappPage));
