import { Button } from "@/components/show_homework/empty_task/styled.js";
import { Pen } from "@styled-icons/bootstrap";
import { Link } from "react-router-dom";
import { EDIT_HOMEWORK } from "@/router/index.jsx";

const EmptyTask = ({ searchParams }) => {
  return (
    <>
      <h2>За эту дату нет домашнего задания </h2>
      <Link to={{ pathname: EDIT_HOMEWORK.path, search: `?${searchParams.toString()}` }}>
        <Button type="button" className="btn">
          <Pen width={20} height={17} /> Указать домашнее задание
        </Button>
      </Link>
    </>
  );
};

export default EmptyTask;
