import React from 'react';
import Loader from 'components/shared/atoms/Loader';
import Header from 'components/shared/moleculs/Header';
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import {useCertificationsStat, useTableData} from "../../../hooks/state/analytics";
import CertificationsPieChart from "./components/Charts/CertificationsPieChart";
import SpecialistsInfoTable from "./components/Table";
import {ChartsWrapper} from "./styled";

const AnalyticsPage = () => {
    const {data, isLoading} = useCertificationsStat();
    const {data: info, isLoading: loading, changeTableData} = useTableData()
    return (
        <>
            <Header/>
                {(isLoading || loading) ? (<Loader/>) :
                (<ChartsWrapper>
                        <CertificationsPieChart employeesPedagogicalCertification={data}/>
                        <SpecialistsInfoTable tableData={info} handleChange={changeTableData}/>
                </ChartsWrapper>)
                }
        </>
    );
};

export default withRoutesRules(withAuthSecurity(AnalyticsPage));