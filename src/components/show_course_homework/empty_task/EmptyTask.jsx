import { Button } from "@/components/show_course_homework/empty_task/styled.js";
import { Pen } from "@styled-icons/bootstrap";
import { Link, useSearchParams } from "react-router-dom";
import { EDIT_COURSE_HOMEWORK } from "@/router/index.jsx";

const EmptyTask = () => {
  const [searchParams] = useSearchParams();

  return (
    <>
      <h2>За эту дату нет домашнего задания </h2>
      <Link to={{ pathname: EDIT_COURSE_HOMEWORK.path, search: `?${searchParams.toString()}` }}>
        <Button type="button" className="btn">
          <Pen width={20} height={17} /> Указать домашнее задание
        </Button>
      </Link>
    </>
  );
};

export default EmptyTask;
