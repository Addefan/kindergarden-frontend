import React from 'react';
import { useDashboardData } from 'hooks/state/chart';
import { useGroups } from 'hooks/state/groups';

import Loader from 'components/shared/atoms/Loader';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";

const AnalyticsPage = () => {
    const { data: groups, isLoading } = useGroups();
    const { data, isLoading: loading } = useDashboardData();

    return (
        <>
            <Header />
            <MainWrapper>
                {isLoading || loading ? (
                    <Loader />
                ) : (
                    <>
                        <h1>Testing</h1>
                    </>
                )}
            </MainWrapper>
        </>
    );
};

export default withRoutesRules(withAuthSecurity(AnalyticsPage));