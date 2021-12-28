import React from 'react';
import { Title, Wrapper, TableContainer, Table, TableRow, HeaderItem, TableData, SmallHeaderItem, HeaderItemTest } from './styled';

const ResultTables = () => (
  <Wrapper>
    <Title>Оценка вех развития</Title>
    <TableContainer>
      <Table>
        <TableRow>
          <HeaderItem>Имя</HeaderItem>
          <TableData>Иваанов Иван Иванович</TableData>
        </TableRow>
        <TableRow>
          <HeaderItem>Дата Рождения</HeaderItem>
          <TableData>30.04.2001</TableData>
        </TableRow>
        <TableRow>
          <HeaderItem>Возраст на момент тестирования</HeaderItem>
          <SmallHeaderItem>1</SmallHeaderItem>
          <TableData>5 лет</TableData>
          <SmallHeaderItem>2</SmallHeaderItem>
          <TableData>6 лет</TableData>
          <SmallHeaderItem>3</SmallHeaderItem>
          <TableData>7 лет</TableData>
          <SmallHeaderItem>4</SmallHeaderItem>
          <TableData>8 лет</TableData>
        </TableRow>
      </Table>
    </TableContainer>
    <TableContainer>
      <Table>
        <TableRow>
          <HeaderItem>Ключ</HeaderItem>
          <HeaderItemTest>Баллы</HeaderItemTest>
          <HeaderItemTest>Даты</HeaderItemTest>
          <HeaderItemTest>Цвет</HeaderItemTest>
          <HeaderItemTest>Тестирующий</HeaderItemTest>
        </TableRow>
        <TableRow>
          <HeaderItem>1 тест</HeaderItem>
          <TableData>58</TableData>
          <TableData>30.04.2001</TableData>
          <TableData>Красный</TableData>
          <TableData>Соколов А.П.</TableData>
        </TableRow>
        <TableRow>
          <HeaderItem>2 тест</HeaderItem>
          <TableData>99</TableData>
          <TableData>30.04.2001</TableData>
          <TableData>Синий</TableData>
          <TableData>Соколов А.П.</TableData>
        </TableRow>
        <TableRow>
          <HeaderItem className="header__item">2 тест</HeaderItem>
          <TableData>78</TableData>
          <TableData>30.04.2001</TableData>
          <TableData>Зеленый</TableData>
          <TableData>Соколов А.П.</TableData>
        </TableRow>
      </Table>
    </TableContainer>
  </Wrapper>

)

export default ResultTables;