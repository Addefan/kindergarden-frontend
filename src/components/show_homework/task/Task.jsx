import { useState } from "react";
import { Button, FileName, FileWrapper, TaskBody, TaskTitle } from "@/components/show_homework/task/styled.js";
import { Pen } from "@styled-icons/bootstrap";
import ChildrenSearch from "@/components/shared/children_search/ChildrenSearch.jsx";
import Table from "@/components/show_homework/table/Table.jsx";
import { createSearchParams, Link } from "react-router-dom";
import { EDIT_HOMEWORK } from "@/router/index.jsx";

const Task = ({ selectedGroup, task, searchParams }) => {
  const [searchChild, setSearchChild] = useState("");
  const { title, description, grouptaskmark_set: grouptaskmarkSet, taskfile_set: taskfileSet } = task;

  const handleChangeSearch = (event) => {
    setSearchChild(event.target.value);
  };

  return (
    <div className="container-fluid">
      <TaskTitle> {title} </TaskTitle>
      <Link
        to={{
          pathname: EDIT_HOMEWORK.path,
          search: `?${createSearchParams(searchParams)}`,
        }}
      >
        <Button type="button" className="btn btn-outline-primary">
          <Pen width={20} height={17} /> Редактировать
        </Button>
      </Link>
      <TaskBody> {description} </TaskBody>
      <FileWrapper>
        <FileName> Файлы: </FileName>
        {taskfileSet.map(({ file }) => (
          <a key={file} href={file} className="btn btn-sm btn-outline-secondary">
            {file.split("/").at(-1)}
          </a>
        ))}
      </FileWrapper>
      <ChildrenSearch handleChangeSearch={handleChangeSearch} />
      {selectedGroup && (
        <Table data={selectedGroup} marks={grouptaskmarkSet} defaultGroup={2} searchChild={searchChild} />
      )}
    </div>
  );
};

export default Task;
