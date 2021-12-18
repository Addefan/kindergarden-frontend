import React, { useEffect, useState } from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import LevelTableConfig from 'config/LevelTableConfig';
import Loader from 'components/shared/atoms/Loader';
import AsideColumn from 'components/shared/moleculs/AsideColumn';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from '../components/LeftUserInfo/styled';
import LevelSwitcher from '../components/LevelSwitcher';
import VbMappTable from '../components/VbMappTable/VbMappTable';
import ResultTables from '../components/ResultTables/ResultTables';

const VbMapp = () => {
  const [activeLevel, setActiveLevel] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  }, [activeLevel]);

  return (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          {activeLevel === 'res' ? <ResultTables /> : loading ? <Loader /> : <VbMappTable level={LevelTableConfig[activeLevel]} />}
        </MainContent>
      </MainWrapper>
      <LevelSwitcher activeLevel={activeLevel} setActiveLevel={setActiveLevel} />
    </>
  );
}

export default withAuthSecurity(VbMapp) ;