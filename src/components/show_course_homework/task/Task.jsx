import { useState } from "react";
import { Button, FileName, FileWrapper, TaskBody, TaskTitle } from "@/components/show_course_homework/task/styled.js";
import { Pen } from "@styled-icons/bootstrap";
import { Link, useSearchParams } from "react-router-dom";
import ChildrenSearch from "@/components/shared/children_search/ChildrenSearch.jsx";
import Table from "@/components/show_course_homework/table/Table.jsx";
import { EDIT_COURSE_HOMEWORK } from "@/router/index.jsx";

const Task = ({ selectedEvent, task, attenders }) => {
  const [searchParams] = useSearchParams();
  const [searchChild, setSearchChild] = useState("");
  const { title, description, courseeventtaskmark_set: courseTaskMarkSet, taskfile_set: taskfileSet } = task;

  const handleChangeSearch = (event) => {
    setSearchChild(event.target.value);
  };

  return (
    <div className="container-fluid">
      <TaskTitle> {title} </TaskTitle>
      <Link to={{ pathname: EDIT_COURSE_HOMEWORK.path, search: searchParams.toString() }}>
        <Button type="button" className="btn btn-outline-primary">
          <Pen width={20} height={17} /> Редактировать
        </Button>
      </Link>
      <TaskBody> {description} </TaskBody>
      <FileWrapper>
        <FileName> Файлы: </FileName>
        {taskfileSet.map(({ file }) => (
          <a href={file} className="btn btn-sm btn-outline-secondary">
            {file.split("/").at(-1)}
          </a>
        ))}
      </FileWrapper>
      <ChildrenSearch handleChangeSearch={handleChangeSearch} />
      {selectedEvent && (
        <Table
          data={selectedEvent}
          attenders={attenders}
          marks={courseTaskMarkSet}
          defaultGroup={2}
          searchChild={searchChild}
        />
      )}
    </div>
  );
};

export default Task;
