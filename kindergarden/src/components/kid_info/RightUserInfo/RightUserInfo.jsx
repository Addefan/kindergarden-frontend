import userHasAccess from "@/services/hasAccess.js";
import { useCallback, useContext, useEffect, useState } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getRadarChartDataApi, getRadarChartVbmappDataApi, getTestingsApi } from "@/api/state/child.js";
import { getDiagnosticsApi } from "@/api/state/diagnostics.js";
import { apiHostTestingSystem } from "@/services/consts.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { ArcElement, Chart as ChartJS, Legend, RadialLinearScale, Tooltip, PointElement, LineElement } from "chart.js";
import { Radar } from "react-chartjs-2";
import { Button } from "react-bootstrap";
import { showVbmappButton } from "@/router/rules/elements.js";
import { VBMAPP } from "@/router/index.jsx";
import { ModalContent, Polar, VbmappLink } from "@/components/kid_info/RightUserInfo/styled.js";
import { LeftColumn, Title } from "@/components/kid_info/styled.js";
import { getCurrentPeriodMonth } from "@/services/date.js";
import FeedbackFeed from "@/components/shared/feedback_feed/FeedbackFeed.jsx";
import FeedbackForm from "@/components/kid_info/RightUserInfo/FeedbackForm/FeedbackForm.jsx";
import { generatePath, useLocation, useNavigate } from "react-router-dom";



ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend, PointElement, LineElement);

const RightUserInfo = ({ child, userId }) => {
  const { role, token } = useContext(AuthContext);
  const isShowVbmappButton = userHasAccess({ role: role }, showVbmappButton);
  // TODO move to context, duplication (header.js)
  const accessToken = token
  const { id } = child;
  const navigate = useNavigate();
  let location = useLocation();



  const [testingsData, setTestingsData] = useState([]);
  const [getTestings, isTestingsLoading] = useLoaderAndErrors(getTestingsApi);

  useEffect(() => {
    (async () => {
      const data = await getTestings({id: id});
      setTestingsData(data);
    })();
  }, []);

  const [radarChartData, setRadarChartData] = useState([]);
  const [getRadarChartData, isRadarChartDataLoading] = useLoaderAndErrors(getRadarChartDataApi);

  useEffect(() => {
    (async () => {
      const data = await getRadarChartData(id);
      setRadarChartData(data);
    })();
  }, []);


  const [radarChartVbmappData, setRadarChartVbmappData] = useState([]);
  const [getRadarChartVbmappData, isRadarChartVbmappDataLoading] = useLoaderAndErrors(getRadarChartVbmappDataApi);

  useEffect(() => {
    (async () => {
      const data = await getRadarChartVbmappData(id);
      setRadarChartVbmappData(data);
    })();
  }, []);


  const [diagnostics, setDiagnostics] = useState([]);
  const [getDiagnostics] = useLoaderAndErrors(getDiagnosticsApi);

  useEffect(() => {
    (async () => {
      const data = await getDiagnostics();
      setDiagnostics(data);
    })();
  }, []);

  // TODO: take out radar chart to common component(s) (reuses on parent results page)

  const listPassedTestings = radarChartData.map((testing) => {
    const nowMonth = getCurrentPeriodMonth();
    const score = testing.sessions_grouped_by_month.filter((result) => result.month === nowMonth)[0]?.sessions?.[0]
      ?.score_count;

    return (
      <div>
        <h5>{testing.test_name}</h5>
        <ModalContent>
          {score != null ? `Результат интерпретации: ${score}` : "Тестирование еще не пройдено"}
        </ModalContent>
      </div>
    );
  });

  // TODO видел то же самое на бекенде, надо брать инфу оттуда
  const month = { 9: [], 12: [], 5: [] }; // September, December, May
  const idx2Month = { 0: "9", 1: "12", 2: "5" };
  const labelsName = [];

  radarChartData?.forEach((testing) => {
    labelsName.push(testing.test_name.split(/\s|-/));

    let remainMonths = ["9", "12", "5"];
    testing.sessions_grouped_by_month.forEach((result) => {
      const { id: session_id, level, test_id } = result.sessions[0];
      remainMonths = remainMonths.filter((remainMonth) => +remainMonth !== result.month);
      month[result.month].push({ r: level > 3 ? 3 : level, id: session_id, test_id });
    });

    remainMonths.forEach((remainMonth) => {
      month[remainMonth].push({ r: 0, id: null });
    });
  });

  // VB-MAPP starts
  labelsName.push("Поведение");
  let remainMonths = ["9", "12", "5"];

  radarChartVbmappData?.forEach((result) => {
    remainMonths = remainMonths.filter((remainMonth) => +remainMonth !== result.month);
    month[result.month].push({ r: result.session.level, id: `VB-MAPP${result.month}`, isVbmapp: true });
  });

  remainMonths.forEach((remainMonth) => {
    month[remainMonth].push({ r: 0, id: null });
  });
  // VB-MAPP ends

  const emptyDiagnostics = diagnostics.filter(
    (diagnostic) => !radarChartData.some((testing) => diagnostic.name === testing.test_name),
  );

  emptyDiagnostics.forEach((diagnostic) => {
    labelsName.push(diagnostic.name.split(/\s|-/));
    listPassedTestings.push(
      <div>
        <h5>{diagnostic.name}</h5>
        <ModalContent>Тестирование еще не пройдено</ModalContent>
      </div>,
    );
    Object.keys(month).forEach((monthNumber) => month[monthNumber].push({ r: 0, id: null }));
  });

  const dataColor = [`rgb(136, 199, 130)`, `rgb(224, 137, 137)`, `rgb(112, 135, 192)`];

  const dataChart = {
    labels: labelsName,
    datasets: [
      {
        label: "Сентябрь",
        data: month["9"],
        fill: false,
        backgroundColor: dataColor[0],
        borderColor: dataColor[0],
        pointBackgroundColor: dataColor[0],
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: dataColor[0],
      },
      {
        label: "Декабрь",
        data: month["12"],
        fill: false,
        backgroundColor: dataColor[1],
        borderColor: dataColor[1],
        pointBackgroundColor: dataColor[1],
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: dataColor[1],
      },
      {
        label: "Май",
        data: month["5"],
        fill: false,
        backgroundColor: dataColor[2],
        borderColor: dataColor[2],
        pointBackgroundColor: dataColor[2],
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: dataColor[2],
      },
    ],
  };

  const authTestingSystem = (e, test_id) => {
    e.preventDefault();
    const formElement = document.querySelector(`#test_${test_id}`);
    formElement.submit();
  };

  const lineOptions = {
    onClick: (e, elements) => {
      let element = elements[0];
      element = month[idx2Month[element.datasetIndex]][element.index];

      if (element.r === 0) {
        return;
      }

      if (element.isVbmapp) {
          navigate(generatePath(VBMAPP.path, {id: id}))
        return;
      }
      // TODO: НАЙТИ КАК ПРАВИЛЬНО СОСТАВИТЬ ПУТЬ - не работает сейчас
      navigate(`${apiHostTestingSystem}/tests/${element.test_id}/sessions/${element.id}`)

    },
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "rgb(0,0,0)",
          font: {
            size: 14,
          },
        },
      },
    },
    responsive: true,
    scales: {
      r: {
        pointLabels: {
          display: true,
          color: "black",
          font: {
            size: 14,
            wordBreak: true,
          },
        },
        suggestedMin: 0,
        suggestedMax: 3,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const listTestings = testingsData.map((testing, index) =>
    testing.is_main ? (
      <VbmappLink>
        <form method="get" action={`${apiHostTestingSystem}/auth/`} id={`test_${index}`}>
          <input type="hidden" name="token" value={accessToken} />
          <input type="hidden" name="next" value={`${apiHostTestingSystem}/run_test/${testing.hash}/?child_id=${id}`} />
          <a
            href={`${apiHostTestingSystem}/run_test/${testing.hash}/?child_id=${id}`}
            rel="noreferrer noopener"
            title={testing.description}
            target="_blank"
            id={`test_${index}`}
            onClick={(e) => authTestingSystem(e, index)}
          >
            {testing.name}
          </a>
        </form>
      </VbmappLink>
    ) : null,
  );

  // const [portraitData, setPortraitData] = useState([]);
  // const [getPortraitData, isPortraitDataLoading] = useLoaderAndErrors(getPortraitApi);
  //
  // useEffect(() => {
  //   (async () => {
  //     const data = await getPortraitData(id);
  //     setPortraitData(data);
  //   })();
  // }, []);
  // const listPortraitTestings = portraitData?.map((testing) =>
  //   testing.is_active ? (
  //     <VbmappLink>
  //       <a
  //         href={`${testing.url}?question_child_id=${id}&question_user_id=${userId}`}
  //         target="_blank"
  //         rel="noreferrer noopener"
  //       >
  //         {testing.title}
  //       </a>
  //     </VbmappLink>
  //   ) : null,
  // );

  const UploadDOCX = useCallback((childId) => {
    window.open(`${apiHostTestingSystem}/child/${childId}/conclusions/`);
  }, []);

  return (
    <>
      {isTestingsLoading ? (
        <Loader />
      ) : (
        <LeftColumn>
          <Title> Диагностика </Title>
          {isShowVbmappButton && (
            <></>
            // <Link route={VBMAPP.name} params={{ id }}>
            //   <VbmappLink>VB-MAPP</VbmappLink>
            // </Link>
          )}
          {listTestings && testingsData ? listTestings : <Loader />}
          {/*{listPortraitTestings && portraitData ? listPortraitTestings : <Loader />}*/}
          {isRadarChartDataLoading || isRadarChartVbmappDataLoading ? (
            <Loader />
          ) : (
            <div style={{ overflowX: "auto" }}>
              <Title> Заключение </Title>
              <Polar>
                <Radar data={dataChart} options={lineOptions} />
              </Polar>
            </div>
          )}
          {/* {firstLevel}/ */}
          {/* {secondLevel */}
          {/* {thirdLevel} */}
          {
            <>
              <Button style={{ backgroundColor: "#115590", marginBottom: "12px" }} onClick={() => UploadDOCX(id)}>
                Скачать заключение
              </Button>
            </>
          }
          {/* {listPassedTestings} */}
          <Title>Комментарии</Title>
          <FeedbackFeed childId={id} />
          <FeedbackForm childId={id} />
        </LeftColumn>
      )}
    </>
  );
};

export default RightUserInfo;
