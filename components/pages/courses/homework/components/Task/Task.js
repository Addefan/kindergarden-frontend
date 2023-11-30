import React, { useState } from "react";
import { Link } from "routes";
import { EDIT_COURSE_HOMEWORK } from "config/routes";
import { Pen } from "@styled-icons/bootstrap";
import ChildrenSearch from "components/shared/atoms/ChildrenSearch";
import { Button, FileName, FileWrapper, TaskBody, TaskTitle } from "./styled";
import Table from "../Tabel";

const Task = ({ selectedEvent, task, query, attenders }) => {
  const [searchChild, setSearchChild] = useState("");
  const { title, description, courseeventtaskmark_set: courseTaskMarkSet, taskfile_set: taskfileSet } = task;

  const handleChangeSearch = (event) => {
    setSearchChild(event.target.value);
  };

  return (
    <div className="container-fluid">
      <TaskTitle> {title} </TaskTitle>
      <Link href={{ pathname: EDIT_COURSE_HOMEWORK.pattern, query }}>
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
