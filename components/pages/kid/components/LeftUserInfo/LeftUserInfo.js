import React from 'react';
import {LeftColumn, Title} from './styled';
import VisitGardenChart from '../dashboard/VisitGardenChart';
import Application from './application';
import Parent from './parent';

const LeftUserInfo = ({child}) => {
  const {application, attended, notAttended, individualAttended, individualNotAttended, parent} = child;

  return (
    <>
      <LeftColumn>
        {parent && <Title> Информация о родителях </Title>}
        {parent && parent?.map(user => <Parent parent={user}/>)}

        {/* {application.length !== 0 && <Application application={application[0]}/>} */}

        <Title> Анализ посещаемости </Title>

        {(!!attended || !!notAttended) ? (
            <div style={{ overflowX: "auto"}}>
              <VisitGardenChart
                title="Табель посещаемости Десткого сада"
                data={[
                  {category: 'Посетил', value: attended},
                  {category: 'Пропущено', value: notAttended},
                ]}
              />
            </div>
        ) : (
          'У нас нет данных'
        )}
        {(!!individualNotAttended || !!individualNotAttended) && (
            <div style={{ overflowX: "auto"}}>
              <VisitGardenChart
                title="Табель посещаемости индивидуальных занятий"
                data={[
                  {category: 'Посетил', value: individualAttended},
                  {category: 'Пропущено', value: individualNotAttended},
                ]}
              />
            </div>
        )}

      </LeftColumn>
    </>
  )
}

export default LeftUserInfo;