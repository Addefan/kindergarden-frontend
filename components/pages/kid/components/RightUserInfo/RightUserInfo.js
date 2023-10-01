import React from 'react';
import { Radar } from 'react-chartjs-2';
import { TESTRESULT, VBMAPP } from 'config/routes';
import { Link, Router } from 'routes';
// import moment from 'moment';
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
import {apiHost} from "../../../../../hooks/utils";
import {useRadarChartData} from "../../../../../hooks/state/child";
import {getCurrentPeriodMonth} from "../../../../../utils/date";

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const RightUserInfo = ({ child, userId }) => {
  const isShowVbmappButton = userHasAccess({ role: window.localStorage.getItem('role') }, showVbmappButton);
  // TODO move to context, duplication (header.js)
  const accessToken = typeof window !== 'undefined' ? window.localStorage.getItem('accessToken') : '';
  const { id, testings } = child;
  const { data: radarChartData, isLoading: isRadarChartDataLoading } = useRadarChartData({ id });
  const { data, isLoading } = useTestings(id);
  const { vbmapps } = useVbMappData({ child_id: id, id: null });
      // const resultMonth = [
      // ['September', 'October', 'November'],
      // ['December', 'January', 'February', 'March', 'April'],
      // ['May', 'June', 'July', 'August']]
  let firstLevel = <></>;
  let secondLevel = <></>;
  let thirdLevel = <></>;

  const something = UpdateVBMappLevels(vbmapps);
  if (something.updated) {
    firstLevel = something.firstLevel;
    secondLevel = something.secondLevel;
    thirdLevel = something.thirdLevel;
  }

  const listPassedTestings = radarChartData.map((testing) => {
    const nowMonth = getCurrentPeriodMonth();
    const score = testing.sessions_grouped_by_month
      .filter((result) => result.month === nowMonth)[0]
      ?.sessions?.[0]?.score_count;

    return (
      <div>
        <h5>
          {testing.test_name}
        </h5>
        <ModalContent>
          {score != null ? `Результат интерпретации: ${score}` : "Тестирование еще не пройдено" }
        </ModalContent>
      </div>
    )
  });

  // const listPassedTestings = testings.map((testing) => {
  //   let nowMonth = 0
  //   if (resultMonth[0].includes(moment().format('MMM'))) {
  //     nowMonth = 2
  //   }
  //   else if (resultMonth[1].includes(moment().format('MMM'))) {
  //     nowMonth = 1
  //   }
  //   return(
  //     testing?.is_active ? (
  //       <div>
  //         <h5>
  //           {testing.title}
  //         </h5>
  //         <ModalContent>
  //           {testing.survey_results[nowMonth].interpretation_results}
  //         </ModalContent>
  //       </div>
  //     ) : null )});



    // const labelsName = testings?.map((testing) => testing?.is_active ? (testing.title.split(/\s|-/)): null );

  const month = {"9": [], "12": [], "5": []} // September, December, May
  const labelsName = [];

  radarChartData?.forEach((testing) => {
    labelsName.push(testing.test_name.split(/\s|-/));

    testing.sessions_grouped_by_month.forEach((result) => {
      if (!result.sessions) {
        month[result.month].push({r: 0, id: null});
      } else {
        const { id, level } = result.sessions;
        month[result.month].push({r: level > 3 ? 3 : level, id: id});
      }
    })
  });

  // testings?.forEach((testing) => {
  //     if ( testing?.survey_results[0].id ) {
  //         month[2].push({r: testing?.survey_results[0]?.interpretation_level, id: testing?.survey_results[0].id});
  //     } else {
  //         month[2].push({r: 0, id: null});
  //     }
  //     if ( testing?.survey_results[1].id ) {
  //         month[1].push({r: testing?.survey_results[1]?.interpretation_level, id: testing?.survey_results[1].id});
  //     } else {
  //         month[1].push({r: 0, id: null});
  //     }
  //     if ( testing?.survey_results[2].id ) {
  //         month[0].push({r: testing?.survey_results[2]?.interpretation_level, id: testing?.survey_results[2].id});
  //     }
  //     else {
  //         month[0].push({r: 0, id: null});
  //     }
  // });

 const dataColor = [`rgb(136, 199, 130)`, `rgb(224, 137, 137)`, `rgb(112, 135, 192)`];


  const dataChart = {
  labels: labelsName,
  datasets: [{
    label: 'Сентябрь',
    data: month["9"],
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
    data: month["12"],
    fill: false,
    backgroundColor: dataColor[1],
    borderColor: dataColor[1],
    pointBackgroundColor: dataColor[1],
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: dataColor[1],
    }, {
    label: 'Май',
    data: month["5"],
    fill: false,
    backgroundColor: dataColor[2],
    borderColor: dataColor[2],
    pointBackgroundColor: dataColor[2],
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: dataColor[2],
    }
  ],
};

    const authTestingSystem = (e, test_id) => {
        e.preventDefault()
        const formElement = document.querySelector(`#test_${test_id}`);
        formElement.submit()
    }

    const lineOptions = {
        onClick: (e, element) => {
            const indices = []
            element?.forEach((elem) => {
                indices.push(month[elem.datasetIndex][elem.index])
            })
            if (indices.length && indices[0].r !==0) {
                Router.pushRoute(TESTRESULT.name, {
                    id,
                    test_1: indices[0].id,
                    test_2: indices[1]?.id,
                    test_3: indices[2]?.id
                });
            }
        },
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

    const listTestings = data.map((testing, index) =>

        <VbmappLink>
            <form method="get" action={`${apiHost}/testing_system/auth/`} id={`test_${index}`}>
                <input type="hidden"
                       name="token"
                       value={accessToken} />
                <input type="hidden"
                       name="next"
                       value={`${apiHost}/testing_system/run_test/${testing.hash}/?child_id=${id}`} />
                <a href={`${apiHost}/testing_system/run_test/${testing.hash}/?child_id=${id}`}
                   rel="noreferrer noopener" title={testing.description} target='_blank'
                   id={`test_${index}`}
                   onClick={(e) => authTestingSystem(e, index)}>
                    {testing.name}</a>
            </form>
        </VbmappLink>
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
          {(listTestings && data) ? listTestings: <Loader/>}
          {(listPortraitTestings && portrait) ? listPortraitTestings : <Loader />}
          { isRadarChartDataLoading ? <Loader /> : (
            <div style={{ overflowX: "auto"}}>
              <Title> Заключение </Title>
              <Polar><Radar
                data={dataChart}
                options={lineOptions}
              /></Polar>
            </div>
          )}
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
