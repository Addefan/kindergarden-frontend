import React from 'react';
import { ModalWindow, ModalContent } from './styled';

const Modal = ({ active, setActive, children, content }) => {
  return (
    <ModalWindow active={active} onClick={() => setActive(false)}>
      <ModalContent active={active} onClick={(e) => e.stopPropagation()}>
        {children || (
          <>
            <h2>{content?.info?.name}</h2>
            <br />
            <h4>Вопросы:</h4>
            {content?.info?.questions.map((question) => {
              return (
                <h3>
                  &emsp;
                  {content?.info.questions.indexOf(question) + 1}) {question.name}
                  &emsp;
                  {question.user_answers[question.user_answers.length - 1].is_correct ? 'Правильно' : 'Не правильно'}
                </h3>
              );
            })}
          </>
        )}
      </ModalContent>
    </ModalWindow>
  );
};

export default Modal;
