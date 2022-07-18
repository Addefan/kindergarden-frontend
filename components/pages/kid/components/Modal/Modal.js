import React from 'react';
import { ModalWindow, ModalContent } from './styled';

const Modal = ({ active, setActive, children, content }) => (
  <ModalWindow active={active} onClick={() => setActive(false)}>
    <ModalContent active={active} onClick={(e) => e.stopPropagation()}>
      {children || (
        <>
          <h2>{content?.title}</h2>
          <br />
          <h4>Вопросы:</h4>
          {content?.survey_results?.slice(-1).map((question) => (
            <h3>
              {question.user_answers.map((answer) => (
                <h6>
                  &emsp;{question.user_answers.indexOf(answer) + 1}) {answer.question}
                  <br />
                  &emsp;&emsp;Ответ пользователя: {answer.user_answer} ({answer.is_correct? 'Правильно' : 'Неправильно'})
                </h6>
              ))}
              <br />
              {question.interpretation_results}
            </h3>
          ))}
        </>
      )}
    </ModalContent>
  </ModalWindow>
);

export default Modal;
