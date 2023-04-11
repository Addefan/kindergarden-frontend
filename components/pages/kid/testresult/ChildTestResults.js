import React, { useCallback } from "react";

import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from "hocs/withRoutesRules";

import {Button} from "react-bootstrap";
import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from '../components/LeftUserInfo/styled';
import {apiUrl} from "hooks/utils";
import {useVbMappData} from "../../../../hooks/state/vbmapp";
import {useTestResult} from "../../../../hooks/state/testresult";



const ChildTestResults = ({ query }) => {
    const { id, test_1, test_2, test_3 } = query;
    const titles  = {One: null, Two: null, Three: null}
    if (test_1) {
        const {testResult: test_1Info} = useTestResult(id, test_1);
        console.log(test_1Info.survey?.title, "survey")
        titles.One = test_1Info.survey?.title
    }
    if (test_2) {
        const {testResult: test_2Info} = useTestResult(id, test_2);
        console.log(test_2Info, ";lsdfkosdjfos")
                titles.Two = test_2Info.survey?.title

    }
    if (test_3) {
        const {testResult: test_3Info} = useTestResult(id, test_3);
        console.log(test_3Info, ";lsdfkosdjfos")
                titles.Three = test_3Info.survey?.title

    }
    const UploadDOCX = useCallback((child_id, test, e) => {
    window.open(
      `${apiUrl}/children/${child_id}/tests/${test}/export_excel/`
    );
  }, []);

    return (
        <>
            <Header/>
            <MainWrapper>
                <MainContent>
                    <p>
                        {titles.One} за Май:
                    </p>
                       <Button
                           style={{ backgroundColor: "#115590", marginBottom: "12px" }}
                           onClick={(e) => UploadDOCX(id, test_1, e)}>
                           Скачать результат диагностики в формате .xlsx
                       </Button>
                    {test_2 ?  (
                        <>
                            <p>
                                {titles.Two} за Декабрь:
                            </p>
                            <Button
                                style={{ backgroundColor: "#115590", marginBottom: "12px" }}
                                onClick={(e) => UploadDOCX(id, test_2, e)}>
                                Скачать результат диагностики в формате .xlsx
                            </Button>
                         </>
                    ) : null }
                     {test_3 ?  (
                         <>
                             <p>
                                {titles.Three} за Сентябрь:
                             </p>
                             <Button
                               style={{ backgroundColor: "#115590", marginBottom: "12px" }}
                               onClick={(e) => UploadDOCX(id, test_3, e)}>
                               Скачать результат диагностики в формате .xlsx
                             </Button>
                         </>
                    ) : null }
                </MainContent>
            </MainWrapper>
        </>
    )
    }
export default withRoutesRules(withAuthSecurity(ChildTestResults));
