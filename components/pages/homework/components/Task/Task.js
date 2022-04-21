import React, { useState } from 'react';
import { Link } from 'routes';
import { EDIT_HOMEWORK } from 'config/routes';
import { Pen } from '@styled-icons/bootstrap';
import ChildrenSearch from "components/shared/atoms/ChildrenSearch";
import { Button, FileName, TaskBody, TaskTitle } from './styled';
import Table from '../Tabel';

const Task = ({ selectedGroup, task, query }) => {
  const [searchChild, setSearchChild] = useState("");
  const { title, description, grouptaskmark_set } = task;

  const handleChangeSearch = (event) => {
    setSearchChild(event.target.value);
  }

  return(
    <div className="container-fluid">
      <TaskTitle> {title} </TaskTitle>
      <Link passHref route={EDIT_HOMEWORK.name} params={query}>
        <Button type="button" className="btn btn-outline-primary">
          <Pen width={20} height={17} />
          {' '}Редактировать
        </Button>
      </Link>
      <TaskBody> {description} </TaskBody>
      <FileName> Файлы: </FileName>
      <ChildrenSearch handleChangeSearch={handleChangeSearch} />
      {selectedGroup && <Table data={selectedGroup} marks={grouptaskmark_set} defaultGroup={2} searchChild={searchChild} />}
    </div>
  )
}

export default Task;
