import React, { useCallback } from "react";
import { Radar } from "react-chartjs-2";
import { VBMAPP } from "config/routes";
import { Link, Router } from "routes";
import userHasAccess from "roles/userHasAccess";
import { showVbmappButton } from "roles/rules/pages";
import FeedbackFeed from "components/shared/moleculs/FeedbackFeed";
import { ArcElement, Chart as ChartJS, Legend, RadialLinearScale, Tooltip } from "chart.js";
import { Button } from "react-bootstrap";
import { LeftColumn, Title, VbmappLink, Polar } from "./styled";
import FeedbackForm from "../FeedbackForm";
import { useTestings } from "../../../../../hooks/state/testings";
import { usePortrait } from "../../../../../hooks/state/portrait_tests";
import Loader from "../../../../shared/atoms/Loader";
import { ModalContent } from "../Modal/styled";
import { useVbMappData } from "../../../../../hooks/state/vbmapp";
import UpdateVBMappLevels from "../../vbmapp/UpdateVbmappLevels";
import { apiHostTestingSystem } from "../../../../../hooks/utils";
import { useRadarChartData, useRadarChartVbmappData } from "../../../../../hooks/state/child";
import { getCurrentPeriodMonth } from "../../../../../utils/date";
import { useDiagnostics } from "../../../../../hooks/state/diagnostics";

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const RightUserInfo = ({ child, userId }) => {
  const isShowVbmappButton = userHasAccess({ role: window.localStorage.getItem("role") }, showVbmappButton);
  // TODO move to context, duplication (header.js)
  const accessToken = typeof window !== "undefined" ? window.localStorage.getItem("accessToken") : "";
  const { id } = child;
  const { data: radarChartData, isLoading: isRadarChartDataLoading } = useRadarChartData({ id });
  const { data: radarChartVbmappData, isLoading: isRadarChartVbmappDataLoading } = useRadarChartVbmappData({ id });
  const { diagnostics } = useDiagnostics();
  const { data, isLoading } = useTestings(id);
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
    (diagnostic) => !radarChartData.some((testing) => diagnostic.name === testing.test_name)
  );

  emptyDiagnostics.forEach((diagnostic) => {
    labelsName.push(diagnostic.name.split(/\s|-/));
    listPassedTestings.push(
      <div>
        <h5>{diagnostic.name}</h5>
        <ModalContent>Тестирование еще не пройдено</ModalContent>
      </div>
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
        Router.pushRoute(VBMAPP.name, { id });
        return;
      }

      Router.push(`${apiHostTestingSystem}/tests/${element.test_id}/sessions/${element.id}`);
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

  const listTestings = data.map((testing, index) =>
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
    ) : null
  );
  const { portrait } = usePortrait();
  const listPortraitTestings = portrait.map((testing) =>
    testing.is_active ? (
      <VbmappLink>
        <a
          href={`${testing.url}?question_child_id=${id}&question_user_id=${userId}`}
          target="_blank"
          rel="noreferrer noopener"
        >
          {testing.title}
        </a>
      </VbmappLink>
    ) : null
  );

  const UploadDOCX = useCallback((childId) => {
    window.open(`${apiHostTestingSystem}/child/${childId}/conclusions/`);
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <LeftColumn>
          <Title> Диагностика </Title>
          {isShowVbmappButton && (
            <Link route={VBMAPP.name} params={{ id }}>
              <VbmappLink>VB-MAPP</VbmappLink>
            </Link>
          )}
          {listTestings && data ? listTestings : <Loader />}
          {listPortraitTestings && portrait ? listPortraitTestings : <Loader />}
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
          {firstLevel}
          {secondLevel}
          {thirdLevel}
          {
            <>
              <h5>Заключение</h5>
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
