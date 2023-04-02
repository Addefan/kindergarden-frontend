import React, {useContext, useEffect, useState} from 'react';
import axios from "axios";
import { Link } from 'routes';
import {apiUrl} from "../../../hooks/utils";
import AuthContext from "../../../contexts/auth-context";
import {LinkTh} from "../groups/styled";


export const DiagnosticResult = ({ childId, diagnosticId, diagnosticLink }) => {
  const urlChildTestings = `${apiUrl}/children/${  childId  }/tests/`;
  const urlChildResults = `${ window.location.href.split('diagnostic', 1)[0] }kid/${  childId  }/`;

  const [data, setData] = useState({});
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {

      const headers = {
        'Content-Type': 'application/json',
        'accept': 'application/json',
        'Authorization': `Token ${getToken()}`,
      }

      try {

        const testings = await axios({
          method: 'get',
          url: urlChildTestings,
          headers,
        });

        setData({
          testings: testings?.data,
        });


      } catch (error) {
        invalidTokenHandler(error.response.status)
      }
    };

    fetchData();
  }, [getToken, invalidTokenHandler, urlChildTestings]);

  const diagnosticLevels = data.testings?.find((diagnostic) => diagnostic.id === diagnosticId);
  const isDiagnosticDone = diagnosticLevels?.survey_results.find((diagnostic) => diagnostic.id !== null);

  return (
    <>
      {isDiagnosticDone ? (
          <div>
              <div>Диагностика пройдена.</div>
              <Link route={urlChildResults}>
                <LinkTh>
                  Посмотреть результаты
                </LinkTh>
              </Link>
          </div>
      ) : (
          <div>
              <div>Диагностика не пройдена.</div>
              <Link route={diagnosticLink}>
                <LinkTh>
                  Пройти диагностику
                </LinkTh>
              </Link>
          </div>
      )}

    </>
  )
}