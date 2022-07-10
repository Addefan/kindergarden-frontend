import React, {useState} from 'react';
import {  LeftColumn, Title } from './styled';
import VisitGardenChart from '../dashboard/VisitGardenChart';
import Application from './application';
import Parent from './parent';
import Modal from '../Modal'
import {VbmappLink} from "../RightUserInfo/styled";

const LeftUserInfo = ({ child }) => {
  const { application, attended, notAttended, individualAttended, individualNotAttended, parent, testings} = child;
  const [modalActive, setModalActive] = useState(false);

  const listTestings = testings.map((testing) =>
    testing?.is_active ? (
      <div>
        <VbmappLink onClick={() => setModalActive(true)}> {testing.title} </VbmappLink>
        <div>
          <Modal active={modalActive} setActive={setModalActive}>
            <h2>{testing.info.name}</h2>
            <br/>
            <h4>Вопросы:</h4>
            {testing.info.questions.map((question) => {
              return (
                <h3>
                  &emsp;
                  {testing.info.questions.indexOf(question)+1}) {question.name}
                  &emsp;
                  {question.user_answers[question.user_answers.length - 1].is_correct ?
                    ('Правильно')
                  : ('Не правильно')}
                </h3>
              );
            })}
          </Modal>
        </div>
      </div>
    ) : null,
  );

  return (
    <>
      <LeftColumn>
        {parent && <Title> Информация о родителях </Title>}
        {parent && parent?.map(user => <Parent parent={user} />)}

        {application.length !== 0 && <Application application={application[0]} />}

        <Title> Анализ посещаемости </Title>

        {(!!attended || !!notAttended) ? (
          <VisitGardenChart
            title="Табель посещаемости Десткого сада"
            data={[
              { category: 'Посетил', value: attended },
              { category: 'Пропущено', value: notAttended },
            ]}
          />
        ) : (
          'У нас нет данных'
        )}
        {(!!individualNotAttended || !!individualNotAttended) && (
          <VisitGardenChart
            title="Табель посещаемости индивидуальных занятий"
            data={[
              { category: 'Посетил', value: individualAttended },
              { category: 'Пропущено', value: individualNotAttended },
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