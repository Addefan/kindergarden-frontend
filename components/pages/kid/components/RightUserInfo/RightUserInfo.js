import React, { useRef } from 'react';
import { Radar, getElementsAtEvent ,getElementsAtAxis } from 'react-chartjs-2';
import { VBMAPP } from 'config/routes';
import { Link } from 'routes';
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

  // const dataPercent = []
  // const labelsName = testings?.map((testing) => testing?.is_active ? (testing.title): null );
  // testings?.forEach((testing) => {testing?.survey_results?.slice(-1).map((question) =>
  //     dataPercent.push({result: question.interpretation_percent, information: "lol"}))});
  // const vbmappData = vbmapps[Object.values(vbmapps).length-1]
  // dataPercent.push({result: vbmappData?.points, information: "kek"})
  // labelsName.push('VBMapp')
  // const dataColor = [...new Array(dataPercent?.length)].map((_, i) => `rgba(${(i * 61 + 47) % 255}, ${(i * 13 + 3) % 255 }, ${(i * 97 + 13) % 255}, 0.5)`);
  // const dataPolar = {
  //   labels: labelsName,
  //   datasets: [
  //       {
  //         label: '# of test',
  //         data: dataPercent,
  //         backgroundColor: dataColor,
  //         borderWidth: 1,
  //       },
  //   ],
  // };

    const labelsName = testings?.map((testing) => testing?.is_active ? (testing.title): null );
// const labelsName = [1, 2, 3, 4, 5]
  const dataSeptember = []
  const dataDecember = []
  const dataMay = []
  //   const dataMay = [{r:75, i: 'roma'}, {r:59, i: 'roma'}, {r:90, i: 'roma'}, {r:81, i: 'roma'}, {r:56, i: 'roma'}];
    // const all = [dataMay, dataDecember, dataSeptember]

  testings?.forEach((testing) => {
    dataSeptember.push({r: testing?.survey_results[0].interpretation_level, id: testing?.survey_results[0].id});
    dataDecember.push({r: testing?.survey_results[1].interpretation_level, id: testing?.survey_results[0].id});
    dataMay.push({r: testing?.survey_results[2].interpretation_level, id: testing?.survey_results[0].id});
  });

  // const dataColor = [...new Array(3)].map((_, i) => `rgba(${(i * 31 + 47) % 255}, ${(i * 13 + 103) % 255 }, ${(i * 97 + 3) % 255}, 0.5)`);
 const dataColor = [`rgb(136, 199, 130)`, `rgb(224, 137, 137)`, `rgb(112, 135, 192)`];

  const data_ = {
  labels: labelsName,
  datasets: [{
    label: 'Май',
    data: dataMay,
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
    data: dataDecember,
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
    data: dataSeptember,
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

 const chartRef = useRef();
 const myChar = new ChartJS(data_);
 // const onButtonClick  = event => {
 //     console.log(getElementsAtEvent(chartRef.current, event))
 //  };

const lineOptions = {
  onClick: (e, element) => {
      window.location.href = window.location + '/testresult'
    // if (element.length > 0) {
    //     element.map((elem) => console.log(all[elem.datasetIndex][elem.index]))
      //   console.log(elem.index, elem.datasetIndex)
// }
      console.log(element)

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
              ref = {chartRef}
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
