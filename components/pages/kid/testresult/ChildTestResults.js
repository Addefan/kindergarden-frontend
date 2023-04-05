import React, { useCallback } from "react";

import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from "hocs/withRoutesRules";

import {Button} from "react-bootstrap";
import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from '../components/LeftUserInfo/styled';
import {apiUrl} from "hooks/utils";



const ChildTestResults = ({ query }) => {
    const { id, test_1, test_2, test_3 } = query;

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
                       <Button
                           style={{ backgroundColor: "#115590", marginBottom: "12px" }}
                           onClick={(e) => UploadDOCX(id, test_1, e)}>
                           Скачать результат диагностики в формате .xlsx
                       </Button>
                    {test_2 ?  (
                         <Button
                           style={{ backgroundColor: "#115590", marginBottom: "12px" }}
                           onClick={(e) => UploadDOCX(id, test_2, e)}>
                           Скачать результат диагностики в формате .xlsx
                       </Button>
                    ) : null }
                     {test_3 ?  (
                         <Button
                           style={{ backgroundColor: "#115590", marginBottom: "12px" }}
                           onClick={(e) => UploadDOCX(id, test_3, e)}>
                           Скачать результат диагностики в формате .xlsx
                       </Button>
                    ) : null }
                </MainContent>
            </MainWrapper>
        </>
    )
    }
export default withRoutesRules(withAuthSecurity(ChildTestResults));
