import React, {useContext, useEffect, useState} from 'react';
import axios from "axios";
import { Link } from 'routes';
import {apiUrl} from "../../../hooks/utils";
import AuthContext from "../../../contexts/auth-context";
import {LinkTh} from "../groups/styled";


export const DiagnosticResult = ({ childId, diagnosticId, diagnosticLink }) => {
  const urlChildTestings = `${apiUrl}/children/${  childId  }/tests/`;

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
        console.log(error)
      }
    };

    fetchData();
  }, [getToken, invalidTokenHandler, urlChildTestings]);

  const isDiagnosticDone = data.testings?.find((diagnostic) => diagnostic.id === diagnosticId);

  return (
    <>
      {isDiagnosticDone ? (
          <div>Диагностика пройдена. Вот результаты</div>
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