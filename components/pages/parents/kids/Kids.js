import React, { useState, useContext } from 'react';
import { useProfile } from 'hooks/state/profile';
import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { PolarArea } from 'react-chartjs-2';

import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import Loader from 'components/shared/atoms/Loader';
import FeedbackFeed from 'components/shared/moleculs/FeedbackFeed';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled'; // TODO move to shared
import axios from "axios";
// import Modal from 'react-bootstrap/Modal';
import VisitCalendar from './VisitCalendar';
import { Title, PassedTest, Polar } from './styled';
import {apiUrl} from "../../../../hooks/utils";
import AuthContext from "../../../../contexts/auth-context";
import UpdateVBMappLevels from "../../kid/vbmapp/UpdateVbmappLevels";
// import {VbmappLink} from "../../kid/components/RightUserInfo/styled";


ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const KidsPage = () => {
  let firstLevel = <></>;
  let secondLevel = <></>;
  let thirdLevel = <></>;
  const [vbmapps, setVbmapps] = useState({});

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
  const resultlistPassedTestings =  childTestings?.map((testing) =>
    testing?.is_active ? (
      <div>
          <h5>
              {testing.title}
          </h5>
          {testing?.survey_results?.slice(-1).map((question) => (
              <PassedTest>
                  {question.interpretation_results}
              </PassedTest>
          ))}
      </div>
    ) : null,
  );

  const dataPercent = []
  const labelsName = childTestings?.map((testing) => testing?.is_active ? (testing.title): null );
  childTestings?.forEach((testing) => {testing?.survey_results?.slice(-1).map((question) =>
      dataPercent.push(question.interpretation_percent))});
  const dataColor = [...new Array(dataPercent?.length)].map((_, i) => 'rgba(' + (i * 61 + 47) % 255 + ', ' +
      (i * 13 + 3) % 255 +', ' + (i * 97 + 13) % 255  +', 0.5)');

  const vbmappData = vbmapps?.results?.slice(-1).interpretations;
  const vbmappPercent = vbmappData ? [vbmappData[1], vbmappData[3], vbmappData[5]] : [];
  const labelsVBMapp = ['1 уровень VBMapp', '2 уровень VBMapp', '3 уровень VBMapp'];

  const data = {
    labels: labelsName.concat(labelsVBMapp),
    datasets: [
        {
          label: '# of test',
          data: dataPercent.concat(vbmappPercent),
          backgroundColor: dataColor,
          borderWidth: 1,
        },
    ],
  };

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
  // const listTestings = childTestings?.map((testing) =>
  //   testing?.is_active ? (
  //     <div>
  //        <VbmappLink onClick={() => {
  //          setModalActive(true)
  //          setModalContent(testing)
  //        }}
  //        > {testing.title} </VbmappLink>
  //        <>
  //          <Modal active={modalActive} setActive={setModalActive} content={modalContent}/>
  //        </>
  //      </div>
  // ) : null,
  // );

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

            <h2>Посещаемость</h2>
            <div>
            {Object.keys(selectedChild).length ? (
              <>
                <VisitCalendar
                  child={selectedChild}
                  group={selectedChild.group}
                />
                <Title className="mt-8">Комментарии</Title>
                <FeedbackFeed childId={selectedChild.id} />
                   <h1>Заключение</h1>
                <Polar><PolarArea data={data} /></Polar>
                        {firstLevel}
                        {secondLevel}
                        {thirdLevel}
                  { TestExist ? (
                      <>
                        {resultlistPassedTestings}</>
                  ): (<h6>Пока нет заключения</h6>)}
              </>
            ) : (
              <h1>Ребенок не выбран</h1>
            )}
            </div>
              {/* {childTestings.length > 0 ?* /}
              {/*    <div> */}
              {/*    <h2>Тестирования</h2>* /}
              {/*{listTestings} */}
              {/*    </div> : */}
              {/*    null */}
              {/* } */}
          </div>
        </MainContent>
      </MainWrapper>
    </>
  );
};

KidsPage.displayName = 'KidsPage';

export default withRoutesRules(withAuthSecurity(KidsPage));
