import React from 'react';
import moment from 'moment';
import Mod from '../Modal/Modal'

import { Title, Wrapper, TableContainer, Table, TableRow, HeaderItem, TableData, SmallHeaderItem, HeaderItemTest} from './styled';

const colorsName = {
  '#965EBC' : 'Фиолетовый',
  '#5BA0E3' : 'Голубой',
  '#f5d11b' : 'Жёлтый',
  '#1DB404' : 'Зелетный',
  '#111111' : 'Чёрный'
}


const ResultTables = ({ child, vbmapps }) => {
  const { last_name, first_name, patronymic, birthdate} = child;
  const dateString = moment(birthdate).format('DD.MM.YYYY');
  const fullName = patronymic ? `${last_name  } ${first_name  } ${patronymic}` : `${first_name  } ${last_name}`;

  return (
    <Wrapper>
      <Title>Оценка вех развития</Title>
      <TableContainer>
        <Table>
          <TableRow>
            <HeaderItem>Имя</HeaderItem>
            <TableData>{fullName}</TableData>
          </TableRow>
          <TableRow>
            <HeaderItem>Дата Рождения</HeaderItem>
            <TableData>{ dateString }</TableData>
          </TableRow>
          <TableRow>
            <HeaderItem>Возраст на момент тестирования</HeaderItem>
            {Object.keys(vbmapps).map((item, i) => (
              <>
                <SmallHeaderItem>{i+ 1}</SmallHeaderItem>
                <TableData>{vbmapps[item]?.child_age} {vbmapps[item]?.child_age >= 5 ? "лет" : "года"} </TableData>
              </>
            ))}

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
            <HeaderItemTest>Уровень 1</HeaderItemTest>
            <HeaderItemTest>Уровень 2</HeaderItemTest>
            <HeaderItemTest>Уровень 3</HeaderItemTest>
          </TableRow>
          {Object.keys(vbmapps).map((item, i) => {
            const teacher = vbmapps[item]?.tester?.user;
            const teacherFullName = teacher.patronymic ? `${teacher.last_name  }. ${teacher.first_name[0]  }. ${teacher.patronymic[0]}.` : `${teacher.last_name} ${teacher.first_name[0]}. `;
            // const interpretations_1 = vbmapps[item].interpretations.level_1? vbmapps[item].interpretations.level_1 : <h6>Нет инерпретации</h6>;
            // const interpretations_2 = vbmapps[item].interpretations.level_2 ? vbmapps[item].interpretations.level_2 : <h6>Нет инерпретации</h6>;
            // const interpretations_3 = vbmapps[item].interpretations.level_3 ? vbmapps[item].interpretations.level_3 : <h6>Нет инерпретации</h6>;


            return (
              <TableRow>
                <HeaderItem>{i+ 1} тест</HeaderItem>
                <TableData>{vbmapps[item].points}</TableData>
                <TableData>{moment(vbmapps[item]?.test_date).format('DD.MM.YYYY')}</TableData>
                <TableData>{colorsName[vbmapps[item]?.color]}</TableData>
                <TableData>{teacherFullName}</TableData>
                 <TableData>
                   <Mod element={vbmapps[item].interpretations.level_1? vbmapps[item].interpretations.level_1 : <h6>Нет инерпретации</h6>} />
                   </TableData>
                 <TableData>
                   <Mod element={vbmapps[item].interpretations.level_2? vbmapps[item].interpretations.level_2 : <h6>Нет инерпретации</h6>} />
                 </TableData>
                 <TableData>
                   <Mod element={vbmapps[item].interpretations.level_3? vbmapps[item].interpretations.level_3 : <h6>Нет инерпретации</h6>} />
                 </TableData>
              </TableRow>
            )
          })}
        </Table>
      </TableContainer>
    </Wrapper>

  )
}

export default ResultTables;