import Loader from "@/components/UI/loader/Loader.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getGroupsApi } from "@/api/state/groups.js";
import { useEffect, useState } from "react";
import { getDashboardDataApi } from "@/api/state/dashboard.js";
import { ChartsWrapper, FlexDiv, FullWidth } from "@/components/dashboard/dashboard_content/styled.js";
import GroupsPieChart from "@/components/dashboard/dashboard_charts/GroupsPieChart.jsx";
import VisitingBarChart from "@/components/dashboard/dashboard_charts/VisitingBarChart.jsx";
import { GroupAttendanceComponent } from "@/components/dashboard/group_attendance/GroupAttendanceComponent.jsx";

const DashboardContent = () => {
  const [groups, setGroups] = useState([]);
  const [fetchGroups, isGroupsLoading] = useLoaderAndErrors(getGroupsApi);
  useEffect(() => {
    (async () => {
      const data = await fetchGroups();
      setGroups(data);
    })();
  }, []);

  const [dashboardData, setDashboardData] = useState([]);
  const [fetchDashboardData, isDashboardDataLoading] = useLoaderAndErrors(getDashboardDataApi);
  useEffect(() => {
    (async () => {
      const data = await fetchDashboardData();
      setDashboardData(data);
    })();
  }, []);
  return isGroupsLoading || isDashboardDataLoading ?
    <Loader /> :
    <FullWidth>
      <ChartsWrapper>
        <FlexDiv>
          <GroupAttendanceComponent groups={groups} />
          <VisitingBarChart title="Присутствовали" data={dashboardData.visits} />
          <VisitingBarChart title="Отсутствовали" data={dashboardData.truancies} />
          <GroupsPieChart groups={groups} />
        </FlexDiv>
      </ChartsWrapper>
    </FullWidth>
};

export default DashboardContent;
