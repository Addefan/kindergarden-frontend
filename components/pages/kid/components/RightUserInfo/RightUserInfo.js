import React from 'react';
import { Radar } from 'react-chartjs-2';
import { TESTRESULT, VBMAPP } from 'config/routes';
import { Link, Router } from 'routes';
import userHasAccess from 'roles/userHasAccess';
import { showVbmappButton } from 'roles/rules/pages';
import FeedbackFeed from 'components/shared/moleculs/FeedbackFeed';
import {ArcElement, Chart as ChartJS, Legend, RadialLinearScale, Tooltip} from "chart.js";
import { LeftColumn, Title, VbmappLink, Polar} from './styled';
import FeedbackForm from '../FeedbackForm';
import { useTestings } from '../../../../../hooks/state/testings';
import { usePortrait } from '../../../../../hooks/state/portrait_tests';
import Loader from '../../../../shared/atoms/Loader';
import { ModalContent} from '../Modal/styled';
import {useVbMappData} from "../../../../../hooks/state/vbmapp";
import UpdateVBMappLevels from "../../vbmapp/UpdateVbmappLevels";

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const RightUserInfo = ({ child, userId }) => {
  const isShowVbmappButton = userHasAccess({ role: window.localStorage.getItem('role') }, showVbmappButton);
  const { id, testings } = child;
  const { data, isLoading } = useTestings();
  const { vbmapps } = useVbMappData({ child_id: id, id: null });
  let firstLevel = <></>;
  let secondLevel = <></>;
  let thirdLevel = <></>;

  const something = UpdateVBMappLevels(vbmapps);
  if (something.updated) {
    firstLevel = something.firstLevel;
    secondLevel = something.secondLevel;
    thirdLevel = something.thirdLevel;
  }

  const listPassedTestings = testings.map((testing) =>
     testing?.is_active ? (
      <div>
          <h5>
              {testing.title}
          </h5>
          {testing?.survey_results?.slice(-1).map((question) => (
              <ModalContent>
                  {question.interpretation_results}
              </ModalContent>
          ))}
      </div>
    ) : null,
  );


    const labelsName = testings?.map((testing) => testing?.is_active ? (testing.title): null );

    const month = [[], [], []] // September, December, May

  testings?.forEach((testing) => {
      if ( testing?.survey_results[0].id ) {
          month[0].push({r: testing?.survey_results[0]?.interpretation_level, id: testing?.survey_results[0].id});
      } else {
          month[0].push({r: 0, id: null});
      }
      if ( testing?.survey_results[1].id ) {
          month[1].push({r: testing?.survey_results[1]?.interpretation_level, id: testing?.survey_results[1].id});
      } else {
          month[1].push({r: 0, id: null});
      }
      if ( testing?.survey_results[2].id ) {
          month[2].push({r: testing?.survey_results[2]?.interpretation_level, id: testing?.survey_results[2].id});
      }
      else {
          month[2].push({r: 0, id: null});
      }
  });

    console.log(month)
 const dataColor = [`rgb(136, 199, 130)`, `rgb(224, 137, 137)`, `rgb(112, 135, 192)`];

  const data_ = {
  labels: labelsName,
  datasets: [{
    label: 'Май',
    data: month[2],
    fill: false,
    backgroundColor: dataColor[0],
    borderColor: dataColor[0],
    pointBackgroundColor: dataColor[0],
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: dataColor[0],
    link: ['https://www.google.com/search?q=mouse+events+js&oq=mouse+&aqs=chrome.1.69i57j0i20i263i512j0i131i433i512j0i433i512j0i512j0i20i263i512j0i512j69i61.9846j0j9&sourceid=chrome&ie=UTF-8', 'https://codesandbox.io/s/react-line-chart-js-r559n?file=/index.js:104-888', 'https://codesandbox.io/s/react-line-chart-js-r559n?file=/index.js:104-888']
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
    link: ['https://codesandbox.io/s/react-line-chart-js-r559n?file=/index.js:104-888', 'https://codesandbox.io/s/react-line-chart-js-r559n?file=/index.js:104-888', 'https://codesandbox.io/s/react-line-chart-js-r559n?file=/index.js:104-888']
  }, {
    label: 'Сентябрь',
    data: month[0],
    fill: false,
    backgroundColor: dataColor[2],
    borderColor: dataColor[2],
    pointBackgroundColor: dataColor[2],
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: dataColor[2],
    link: ['https://codesandbox.io/s/react-line-chart-js-r559n?file=/index.js:104-888', 'https://codesandbox.io/s/react-line-chart-js-r559n?file=/index.js:104-888', 'https://codesandbox.io/s/react-line-chart-js-r559n?file=/index.js:104-888']
  }
  ],
};

const lineOptions = {
  onClick: (e, element) => {
      const indices = []
      element?.forEach((elem) => {
          indices.push(month[elem.datasetIndex][elem.index])
      })
      if (indices.length && indices[0].r !==0) {
          Router.pushRoute(TESTRESULT.name, {
              id: id,
              test_1: indices[0].id,
              test_2: indices[1]?.id,
              test_3: indices[2]?.id
          });
      }
  },
    responsive: true,
    scales: {
      r: {
        pointLabels: {
          display: true,
            color: 'black',
          font: {
            size: 8,
          }
        }
      }
  }
};


  const listTestings = data.map((testing) =>
    testing.is_active ? (
      <VbmappLink>
        {' '}
        <a href={`${testing.url}?question_child_id=${id}&question_user_id=${userId}`} target="_blank" rel="noreferrer noopener">
          {testing.title}
        </a>{' '}
      </VbmappLink>
    ) : null,
  );
  const { portrait } = usePortrait();
  const listPortraitTestings = portrait.map((testing) =>
    testing.is_active ? (
      <VbmappLink>
        {' '}
        <a href={`${testing.url}?question_child_id=${id}&question_user_id=${userId}`} target="_blank" rel="noreferrer noopener">
          {testing.title}
        </a>{' '}
      </VbmappLink>
    ) : null,
  );
  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <LeftColumn>
          <Title> Диагностика </Title>
          {isShowVbmappButton && (
            <Link route={VBMAPP.name} params={{ id }}>
              <VbmappLink> Пройти Vbmapp тестирование </VbmappLink>
            </Link>
          )}
          {listTestings}
          {listPortraitTestings}
          <Title> Заключение </Title>

          <Polar><Radar
              data={data_}
              options={lineOptions}
          /></Polar>
          {firstLevel}
          {secondLevel}
          {thirdLevel}
          {listPassedTestings}
          <Title>Комментарии</Title>
          <FeedbackFeed childId={id} />
          <FeedbackForm childId={id} />
        </LeftColumn>
      )}
    </>
  );
};

export default RightUserInfo;
