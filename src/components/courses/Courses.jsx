import { useEffect, useState } from "react";
import { Typeahead } from "react-bootstrap-typeahead";
import { Calendar } from "@styled-icons/bootstrap";
import moment from "moment/moment";
import Loader from "@/components/UI/loader/Loader.jsx";
import ChildrenSearch from "@/components/shared/children_search/ChildrenSearch.jsx";
import { dateRange } from "@/services/date.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getCoursesApi } from "@/api/state/courses.js";
import Table from "@/components/courses/Table.jsx";

// TODO вынести в константы и заменить все такие же переменные в других файлах на использование этой константы
// все использования можно найти при поиске по проекту по 'numeric'
const dateOptions = { month: "long", year: "numeric" };

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [getCourses, isCoursesLoading] = useLoaderAndErrors(getCoursesApi);
  useEffect(() => {
    (async () => {
      const response = await getCourses();
      setCourses(response);
    })();
  }, []);

  const [selectedCourse, setSelectedCourse] = useState(undefined);
  const currentDateStr = moment().format("YYYY-MM-DD");
  let range = [currentDateStr];

  // TODO исправить баг, в интерфейсе отображается выбранная последняя дата, а запрос идёт за текущую
  // Аналогичная проблема ранее была решена на странице GROUPS
  const [selectedMonth, setSelectedMonth] = useState(currentDateStr);

  if (selectedCourse && selectedCourse.length !== 0) {
    const { start_date, finish_date } = selectedCourse[0];

    range = dateRange(start_date, finish_date);
  }

  const handleChangeMonth = (event) => {
    setSelectedMonth(event.target.value);
  };

  const [searchChild, setSearchChild] = useState("");

  const handleChangeSearch = (event) => {
    setSearchChild(event.target.value);
  };

  if (isCoursesLoading) return <Loader />;

  return (
    <>
      <div className="btn-toolbar mb-3 mt-2">
        <div className="input-group me-2" role="group" aria-label="First group">
          <label className="input-group-text" htmlFor="month">
            Курсы
          </label>
          <Typeahead
            onChange={(selected) => {
              setSelectedCourse(selected);
            }}
            labelKey="title"
            options={courses}
            selected={selectedCourse ? selectedCourse.title : undefined}
            placeholder="Не выбрано"
          />
        </div>
        <ChildrenSearch handleChangeSearch={handleChangeSearch} />
        <div className="input-group me-2">
          <label className="input-group-text" htmlFor="month">
            <Calendar width={16} height={16} />
          </label>
          <select name="" id="month" className="form-control float-right" onChange={handleChangeMonth}>
            {range.map((date) => {
              const dateStr = new Date(date).toLocaleDateString("ru", dateOptions);
              return (
                <option key={date} value={date} selected={selectedMonth.substring(0, 7) === date.substring(0, 7)}>
                  {dateStr[0].toUpperCase()}
                  {dateStr.slice(1)}
                </option>
              );
            })}
          </select>
        </div>
      </div>
      {selectedCourse && selectedCourse.length !== 0 && (
        <Table course={selectedCourse[0]} month={selectedMonth} searchChild={searchChild} />
      )}
    </>
  );
};

export default Courses;
