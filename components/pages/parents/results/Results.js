import React, { useState, useContext } from 'react';
import { useProfile } from 'hooks/state/profile';
import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import moment from 'moment';

import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import Loader from 'components/shared/atoms/Loader';
import FeedbackFeed from 'components/shared/moleculs/FeedbackFeed';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled'; // TODO move to shared
import axios from "axios";
// import Modal from 'react-bootstrap/Modal';
import { Title, PassedTest, Polar, ChildInfoContainer } from './styled';
import {apiUrl} from "../../../../hooks/utils";
import AuthContext from "../../../../contexts/auth-context";
import UpdateVBMappLevels from "../../kid/vbmapp/UpdateVbmappLevels";
import {ModalContent} from "../../kid/components/Modal/styled";
// import {VbmappLink} from "../../kid/components/RightUserInfo/styled";


ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const KidsPage = () => {
  let firstLevel = <></>;
  let secondLevel = <></>;
  let thirdLevel = <></>;
  const [vbmapps, setVbmapps] = useState({});

  const resultMonth = [
      ['May', 'June', 'July', 'August'],
      ['December', 'January', 'February', 'March', 'April'],
      ['September', 'October', 'November']]

  const { profile, isLoading } = useProfile();

  const { child_set } = profile;

  const [selectedChild, setSelectedChild] = useState({});

  const { getToken } = useContext(AuthContext);

  const headers = {
    'Content-Type': 'application/json',
    'accept': 'application/json',
    'Authorization': `Token ${getToken()}`,
  }

  const something = UpdateVBMappLevels(vbmapps);
  if (something.updated) {
    firstLevel = something.firstLevel;
    secondLevel = something.secondLevel;
    thirdLevel = something.thirdLevel;
  }

  const [TestExist, setTestExist] = useState(false)
  const [childTestings, setChildTestings] = useState([]);
  // const [modalActive, setModalActive] = useState(false)
  // const [modalContent, setModalContent] = useState('');

  const resultlistPassedTestings =  childTestings?.map((testing) => {
    let nowMonth = 2
        if (resultMonth[0].includes(moment().format('MMM'))) {
            nowMonth = 0
        }
        else if (resultMonth[1].includes(moment().format('MMM'))) {
            nowMonth = 1
        }
        return(
        testing?.is_active ? (
            <div>
                <h5>
                    {testing.title}
                </h5>
                <ModalContent>
                    {testing.survey_results[nowMonth].interpretation_results}
                </ModalContent>
            </div>
        ) : null )});

  const labelsName = childTestings?.map((testing) => testing?.is_active ? (testing.title): null );
  const handleChangeChild = async (event) => {
    const findChild = child_set.find((childEl) => childEl.id === +event.target.value);
    if (findChild) {
      setSelectedChild(findChild);
      const result = await axios({
        method: 'get',
        url: `${apiUrl}/children/${ findChild.id }/tests/`,
        headers,
      });
      const resultVbmapp = await axios({
        method: 'get',
        url: `${apiUrl}/vbmapps/`,
        params: {child: findChild.id, id: null },
        headers,
      });
      if (result?.data.length !== 0){
          setTestExist(true)
        }
      setChildTestings(result?.data)
      setVbmapps({
        ...resultVbmapp?.data?.results,
      });
    }
  }

  const month = [[], [], []] // September, December, May
  const dataColor = [`rgb(136, 199, 130)`, `rgb(224, 137, 137)`, `rgb(112, 135, 192)`];

  childTestings?.forEach((testing) => {
    if ( testing?.survey_results[0].id ) {
      month[2].push({r: testing?.survey_results[0]?.interpretation_level, id: testing?.survey_results[0].id});
    } else {
      month[2].push({r: 0, id: null});
    }
    if ( testing?.survey_results[1].id ) {
      month[1].push({r: testing?.survey_results[1]?.interpretation_level, id: testing?.survey_results[1].id});
    } else {
      month[1].push({r: 0, id: null});
    }
    if ( testing?.survey_results[2].id ) {
      month[0].push({r: testing?.survey_results[2]?.interpretation_level, id: testing?.survey_results[2].id});
    }
    else {
      month[0].push({r: 0, id: null});
    }
  });
  const lineOptions = {
    plugins: {
      legend: {
        display: true,
        labels: {
          color: 'rgb(0,0,0)',
          font: {
            size: 14
          }
        }
      }
    },
    responsive: true,
    scales: {
      r: {
        pointLabels: {
          display: true,
          color: 'black',
          font: {
            size: 14,
            wordBreak: true
          },
        },
        suggestedMin: 0,
        suggestedMax: 3,
        ticks: {
          stepSize: 1
        }
      }
    }
  };
  const dataChart = {
    labels: labelsName,
    datasets: [
      {
        label: 'Сентябрь',
        data: month[0],
        fill: false,
        backgroundColor: dataColor[0],
        borderColor: dataColor[0],
        pointBackgroundColor: dataColor[0],
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: dataColor[0],
      },
      {
        label: 'Декабрь',
        data: month[1],
        fill: false,
        backgroundColor: dataColor[1],
        borderColor: dataColor[1],
        pointBackgroundColor: dataColor[1],
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: dataColor[1],
      },
      {
        label: 'Май',
        data: month[2],
        fill: false,
        backgroundColor: dataColor[2],
        borderColor: dataColor[2],
        pointBackgroundColor: dataColor[2],
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: dataColor[2],
      },
    ],
  };

  if (isLoading || typeof child_set === 'undefined') return <Loader />;

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="container">
            <div className="btn-toolbar mb-3 mt-2">
                <div className="input-group me-2" role="group" aria-label="First group">
                  {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                    <label className="input-group-text btn-group-header" htmlFor="child">Ребенок</label>
                    <select className="form-select" id="child" onChange={handleChangeChild}>
                      <option value={undefined} selected={!selectedChild}>Не выбрано</option>
                      {child_set.map((childEl) => (
                        <option key={childEl.id} value={childEl.id} selected={+selectedChild.id === childEl.id}>{childEl.first_name} {childEl.last_name}</option>
                      ))}
                    </select>
                </div>
            </div>

            <ChildInfoContainer>
            <div>
            {Object.keys(selectedChild).length ? (
              <>
                <h1> Результаты </h1>
                <Polar>
                  <Radar
                    data={ dataChart }
                    options={ lineOptions }
                  />
                </Polar>
                {firstLevel}
                {secondLevel}
                {thirdLevel}
                { TestExist ? (
                  <>
                    {resultlistPassedTestings}
                  </>
                ): (<h6>Пока нет заключения</h6>)}
                <Title className="mt-8">Комментарии</Title>
                <FeedbackFeed childId={selectedChild.id} />
              </>
            ): (
              <h1>Ребенок не выбран</h1>
            )}
            </div>
            </ChildInfoContainer>
          </div>
        </MainContent>
      </MainWrapper>
    </>
  );
};

KidsPage.displayName = 'KidsPage';

export default withRoutesRules(withAuthSecurity(KidsPage));
