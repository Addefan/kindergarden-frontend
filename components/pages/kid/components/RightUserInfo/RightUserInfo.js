import React from 'react';
import { PolarArea, Radar } from 'react-chartjs-2';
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
  //     dataPercent.push(question.interpretation_percent))});
  // const vbmappData = vbmapps[Object.values(vbmapps).length-1]
  // dataPercent.push(vbmappData?.points)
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
  const fillArray = k => {
  if(!Number.isInteger(k)) return 0;
  if(k >= 0) {
    let arr = [...Array(k).keys()].map(_ => []);
    return arr;
  } else {
    return 0;
  }
}
  const dataPercent = fillArray(labelsName.length)
  let i = 0;
  testings?.forEach((testing) => {testing?.survey_results?.map((question) =>
      dataPercent[i].push(question.interpretation_percent))
    i += 1
  });
  dataPercent?.forEach((precent) => {if (precent.length < 3){while (precent.length !== 3){
      precent.push(0)
    }}})
  const dataSeptember = []
  const dataDecember = []
  const dataMay = []
  const mounth = [dataSeptember, dataDecember, dataMay]
  i = 0
  while (i !== dataPercent.length) {
    dataPercent?.forEach((precent) => {
      mounth[0].push(precent[0])
      mounth[1].push(precent[1])
      mounth[2].push(precent[2])
    })
    i += 1;
  }
  const dataColor = [...new Array(3)].map((_, i) => `rgba(${(i * 61 + 47) % 255}, ${(i * 13 + 3) % 255 }, ${(i * 97 + 13) % 255}, 0.5)`);

const data_ = {
  labels: labelsName,
  datasets: [{
    label: 'Сентябрь',
    data: mounth[0],
    fill: false,
    backgroundColor: dataColor[0],
    borderColor: dataColor[0],
    pointBackgroundColor: dataColor[0],
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: dataColor[0]
  }, {
    label: 'Декабрь',
    data: mounth[1],
    fill: false,
    backgroundColor: dataColor[1],
    borderColor: dataColor[1],
    pointBackgroundColor: dataColor[1],
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: dataColor[1]
  }, {
    label: 'Май',
    data: mounth[2],
    fill: false,
    backgroundColor: dataColor[2],
    borderColor: dataColor[2],
    pointBackgroundColor: dataColor[2],
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: dataColor[2]
  }]
};
  const config_ = {
  type: 'radar',
  data: data_,
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Chart.js Radar Chart'
      }
    }
  },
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

          <Polar><Radar data={data_}/></Polar>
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
