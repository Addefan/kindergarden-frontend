import React from 'react';
import { Link } from 'routes';
import { Pen } from "@styled-icons/bootstrap";
import { EDIT_COURSE_HOMEWORK } from 'config/routes';
import { Button } from "./styled";

const EmptyTaskPage = ({ query }) => (
  <>
    <h2>За эту дату нет домашнего задания </h2>
    <Link href={{ pathname: EDIT_COURSE_HOMEWORK.pattern, query }}>
      <Button type="button" className="btn">
        <Pen width={20} height={17} />
        {' '}Указать домашнее задание
      </Button>
    </Link>
  </>
);

export default EmptyTaskPage;