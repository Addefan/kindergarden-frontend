import React from "react";

import { FlexDiv } from "components/pages/kids/dashboards/styled";
import VisitingBarChart from "components/pages/kids/dashboards/VisitingBarChart";

// import PersonnelComposition from '../PersonnelComposition';
// import { ChartsWrapper, TopData, DataWrapper, FullWidth } from './styled';
// import { Count, ItemWrapper, Name, PersonnelWrapper } from '../PersonnelComposition/styled';
import { ChartsWrapper, FullWidth } from "./styled";
import GroupsPieChart from "../../../kids/dashboards/GroupsPieChart";
import { GroupAttendanceComponent } from "../GroupAttendance/GroupAttendanceComponent";

const MainContent = ({ data, groups }) => (
  <FullWidth>
    {/* TODO удалить комментарии */}
    {/* <TopData> */}
    {/*  <PersonnelComposition /> */}
    {/*  <DataWrapper> */}
    {/*    <PersonnelWrapper> */}
    {/*      <ItemWrapper> */}
    {/*        <Count> 7 </Count> */}
    {/*        <Name> Анкеты,опросы </Name> */}
    {/*      </ItemWrapper> */}
    {/*    </PersonnelWrapper> */}
    {/*    <PersonnelWrapper> */}
    {/*      <ItemWrapper> */}
    {/*        <Count> 19 </Count> */}
    {/*        <Name> Заявки на поступление </Name> */}
    {/*      </ItemWrapper> */}
    {/*    </PersonnelWrapper> */}
    {/*  </DataWrapper> */}
    {/* </TopData> */}
    <ChartsWrapper>
      <FlexDiv>
        <GroupAttendanceComponent groups={groups} />
        <VisitingBarChart title="Присутствовали" data={data.visits} />
        <VisitingBarChart title="Отсутствовали" data={data.truancies} />
        <GroupsPieChart groups={groups} />
      </FlexDiv>
    </ChartsWrapper>
    {/* <div> */}
    {/*  <BudgetCard title="Внебюджет" sum="130 000 руб." /> */}
    {/*  <BudgetCard title="Благотворительность" sum="190 000 руб." /> */}
    {/*  <Appeal */}
    {/*    title="Справки и заявления" */}
    {/*    countLeft={25} */}
    {/*    subtitleLeft="обращений" */}
    {/*    countRight={21} */}
    {/*    subtitleRight="выдано" */}
    {/*  /> */}
    {/*  <Appeal */}
    {/*    title="Обращения родителей" */}
    {/*    countLeft={13} */}
    {/*    subtitleLeft="поступило" */}
    {/*    countRight={11} */}
    {/*    subtitleRight="обработано" */}
    {/*  /> */}
    {/*  <KitchenButton /> */}
    {/* </div> */}
  </FullWidth>
);

export default MainContent;
