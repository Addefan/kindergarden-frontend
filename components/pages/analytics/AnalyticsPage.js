import React from 'react';
import {useDashboardData} from 'hooks/state/chart';
import {useGroups} from 'hooks/state/groups';

import Loader from 'components/shared/atoms/Loader';
import {MainWrapper} from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import EmployeesChart from "../employees/components/EmployeesChart/EmployeesChart";
import {useCertificationsStat} from "../../../hooks/state/analytics";

const AnalyticsPage = () => {
    const {data, isLoading} = useCertificationsStat();
    // const { data, isLoading: loading } = useDashboardData();

    return (
        <>
            <Header/>
            <MainWrapper>
                {isLoading ? (<Loader/>) :
                (
                    <>
                        <EmployeesChart employeesPedagogicalCertification={data}/>
                    </>
                )
                }
            </MainWrapper>
        </>
    );
};

export default withRoutesRules(withAuthSecurity(AnalyticsPage));