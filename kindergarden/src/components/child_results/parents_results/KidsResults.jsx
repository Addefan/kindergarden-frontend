import { useContext, useEffect, useState } from "react";
import { Radar } from "react-chartjs-2";
import AuthContext from "@/contexts/AuthContext.jsx";
import UpdateVBMappLevels from "@/components/child_results/UpdateVbmappLevels.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getRadarChartDataApi, getRadarChartVbmappDataApi } from "@/api/state/child.js";
import { getDiagnosticsApi } from "@/api/state/diagnostics.js";
import { ModalContent } from "@/components/child_results/modal/styled.js";
import { getCurrentPeriodMonth } from "@/services/date.js";
import api from "@/services/axios.config.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { ChildInfoContainer, Polar, Title } from "@/components/child_results/parents_results/styled.js";
import FeedbackFeed from "@/components/shared/feedback_feed/FeedbackFeed.jsx";
import { ArcElement, Chart as ChartJS, Legend, LineElement, PointElement, RadialLinearScale, Tooltip } from "chart.js";
import { apiUrl } from "@/services/consts.js";

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend, PointElement, LineElement);

const KidsResults = () => {
  let firstLevel = <></>;
  let secondLevel = <></>;
  let thirdLevel = <></>;
  const [vbmapps, setVbmapps] = useState({});
  const [selectedChild, setSelectedChild] = useState({});
  const { profile, isProfileLoading } = useContext(AuthContext);
  const { child_set } = profile;

  const something = UpdateVBMappLevels(vbmapps);
  if (something.updated) {
    firstLevel = something.firstLevel;
    secondLevel = something.secondLevel;
    thirdLevel = something.thirdLevel;
  }

  const [radarChartData, setRadarChartData] = useState([]);
  const [getRadarChartData, isRadarChartDataLoading] = useLoaderAndErrors(getRadarChartDataApi);

  useEffect(() => {
    if (!selectedChild.id) {
      return;
    }

    (async () => {
      const data = await getRadarChartData(selectedChild.id);
      setRadarChartData(data);
    })();
  }, [selectedChild]);

  const [radarChartVbmappData, setRadarChartVbmappData] = useState([]);
  const [getRadarChartVbmappData, isRadarChartVbmappDataLoading] = useLoaderAndErrors(getRadarChartVbmappDataApi);

  useEffect(() => {
    if (!selectedChild.id) {
      return;
    }

    (async () => {
      const data = await getRadarChartVbmappData(selectedChild.id);
      setRadarChartVbmappData(data);
    })();
  }, [selectedChild]);

  const [diagnostics, setDiagnostics] = useState([]);
  const [getDiagnostics] = useLoaderAndErrors(getDiagnosticsApi);

  useEffect(() => {
    if (!selectedChild.id) {
      return;
    }

    (async () => {
      const data = await getDiagnostics();
      setDiagnostics(data);
    })();
  }, [selectedChild]);

  const listPassedTestings = radarChartData.map((testing, index) => {
    const nowMonth = getCurrentPeriodMonth();
    const score = testing.sessions_grouped_by_month.filter((result) => result.month === nowMonth)[0]?.sessions?.[0]
      ?.score_count;

    return (
      <div key={index}>
        <h5>{testing.test_name}</h5>
        <ModalContent>
          {score != null ? `Результат интерпретации: ${score}` : "Тестирование еще не пройдено"}
        </ModalContent>
      </div>
    );
  });

  const handleChangeChild = async (event) => {
    const findChild = child_set.find((childEl) => childEl.id === +event.target.value);
    if (findChild) {
      setSelectedChild(findChild);
      const resultVbmapp = await api.get(`${apiUrl}/vbmapps/`, { params: { child: findChild.id, id: null } });
      setVbmapps({
        ...resultVbmapp?.data?.results,
      });
    } else {
      setSelectedChild({});
    }
  };

  // TODO: take out radar chart to common component(s) (reuses on kid page)
  // TODO убрать дублирование кода
  const month = { 9: [], 12: [], 5: [] }; // September, December, May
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
      <div key={diagnostic.id}>
        <h5>{diagnostic.name}</h5>
        <ModalContent>Тестирование еще не пройдено</ModalContent>
      </div>
    );
    Object.keys(month).forEach((monthNumber) => month[monthNumber].push({ r: 0, id: null }));
  });

  const dataColor = [`rgb(136, 199, 130)`, `rgb(224, 137, 137)`, `rgb(112, 135, 192)`];

  const lineOptions = {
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

  if (isProfileLoading || typeof child_set === "undefined") return <Loader />;

  return (
    <div className="container">
      <div className="btn-toolbar mb-3 mt-2">
        <div className="input-group me-2" role="group" aria-label="First group">
          {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
          <label className="input-group-text btn-group-header" htmlFor="child">
            Ребенок
          </label>
          <select className="form-select" id="child" onChange={handleChangeChild}>
            <option value={undefined} selected={!selectedChild}>
              Не выбрано
            </option>
            {child_set.map((childEl) => (
              <option key={childEl.id} value={childEl.id} selected={+selectedChild.id === childEl.id}>
                {childEl.first_name} {childEl.last_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ChildInfoContainer>
        <div>
          {Object.keys(selectedChild).length ? (
            <>
              {isRadarChartDataLoading || isRadarChartVbmappDataLoading ? (
                <Loader />
              ) : (
                <>
                  <h1> Результаты </h1>
                  <Polar>
                    <Radar data={dataChart} options={lineOptions} />
                  </Polar>
                  {firstLevel}
                  {secondLevel}
                  {thirdLevel}
                  {listPassedTestings}
                </>
              )}
              <Title className="mt-8">Комментарии</Title>
              <FeedbackFeed childId={selectedChild.id} />
            </>
          ) : (
            <h1>Ребенок не выбран</h1>
          )}
        </div>
      </ChildInfoContainer>
    </div>
  );
};

export default KidsResults;
