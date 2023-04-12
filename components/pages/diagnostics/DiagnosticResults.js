import React, {useContext, useEffect, useState} from 'react';
import axios from "axios";
import { Link } from 'routes';
import moment from "moment";
import {apiUrl} from "../../../hooks/utils";
import AuthContext from "../../../contexts/auth-context";
import {LinkTh} from "../groups/styled";


export const DiagnosticResult = ({ childId, diagnosticId, diagnosticLink }) => {
  const months = ['04', '05', '06', '07', '08', '09', '10', '11', '01', '02', '03', '12', ];
  const currentDate = moment().format('MM');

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
  const isDiagnosticDone = diagnosticLevels?.survey_results[Math.floor(months.indexOf(currentDate)/4)];

  return (
    <>
      {isDiagnosticDone && (
              <div>
                <div>{isDiagnosticDone.created_at && `Дата прохождения диагностики ${isDiagnosticDone.created_at.slice(0, 10)}`}</div>
                <div>{isDiagnosticDone.interpretation_results}</div>
              </div>
          )}
          <div>
            <div>
              <Link route={urlChildResults}>
                <LinkTh>
                  Перейти на страницу ребенка
                </LinkTh>
              </Link>
            </div>
            <div>
              <Link route={diagnosticLink}>
                <LinkTh>
                  Пройти диагностику
                </LinkTh>
              </Link>
            </div>
          </div>

    </>
  )
}