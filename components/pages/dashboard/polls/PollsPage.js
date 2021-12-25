import React from 'react';
import { Link } from 'routes';
import withAuthSecurity from 'hocs/withAuthSecurity';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';
import Header from 'components/shared/moleculs/Header';
import { VBMAPP } from 'config/routes';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { PollTitle } from './styled';

const PollsData = [
  {
    id: 0,
    title: "VbMapp тестирование",
  },
];

const PollsPage = () => {

  const timesheetList = PollsData.map((poll, i) => {
    const { title } = poll;
    return (
      <Link
        route={VBMAPP.pattern}
        params={{ id: 10 }}
      >
        <PollTitle>{i + 1}. {title}</PollTitle>
      </Link>
    )});


  return (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          {timesheetList}
        </MainContent>
      </MainWrapper>
    </>
  )
}

export default withAuthSecurity(PollsPage);