import React, {useState} from 'react';
import {LeftColumn, Title} from './styled';
import VisitGardenChart from '../dashboard/VisitGardenChart';
import Application from './application';
import Parent from './parent';
import Modal from '../Modal'
import {VbmappLink} from "../RightUserInfo/styled";

const LeftUserInfo = ({child}) => {
  const {application, attended, notAttended, individualAttended, individualNotAttended, parent, testings} = child;
  const [modalActive, setModalActive] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const listTestings = testings.map((testing) =>
    testing?.is_active ? (
      <div>
        <VbmappLink onClick={() => {
          setModalActive(true)
          setModalContent(testing)
        }
        }
        > {testing.title} </VbmappLink>
        <>
          <Modal active={modalActive} setActive={setModalActive} content={modalContent}/>
        </>
      </div>
    ) : null,
  );

  return (
    <>
      <LeftColumn>
        {parent && <Title> Информация о родителях </Title>}
        {parent && parent?.map(user => <Parent parent={user}/>)}

        {application.length !== 0 && <Application application={application[0]}/>}

        <Title> Анализ посещаемости </Title>

        {(!!attended || !!notAttended) ? (
          <VisitGardenChart
            title="Табель посещаемости Десткого сада"
            data={[
              {category: 'Посетил', value: attended},
              {category: 'Пропущено', value: notAttended},
            ]}
          />
        ) : (
          'У нас нет данных'
        )}
        {(!!individualNotAttended || !!individualNotAttended) && (
          <VisitGardenChart
            title="Табель посещаемости индивидуальных занятий"
            data={[
              {category: 'Посетил', value: individualAttended},
              {category: 'Пропущено', value: individualNotAttended},
            ]}
          />
        )}

        <Title> Пройденные тесты </Title>
        {listTestings}
      </LeftColumn>
    </>
  )
}

export default LeftUserInfo;