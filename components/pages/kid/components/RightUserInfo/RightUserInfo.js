import React, {useState} from 'react';
import { VBMAPP } from 'config/routes';
import { Link } from 'routes';
import userHasAccess from 'roles/userHasAccess';
import { showVbmappButton } from 'roles/rules/pages';
import FeedbackFeed from 'components/shared/moleculs/FeedbackFeed';
import Modal from 'react-bootstrap/Modal';
import { LeftColumn, Title, VbmappLink } from './styled';
import FeedbackForm from '../FeedbackForm';
import { useTestings } from '../../../../../hooks/state/testings';
import { usePortrait } from '../../../../../hooks/state/portrait_tests';
import Loader from '../../../../shared/atoms/Loader';
import { ModalContent} from '../Modal/styled';

const RightUserInfo = ({ child, userId }) => {
  const isShowVbmappButton = userHasAccess({ role: window.localStorage.getItem('role') }, showVbmappButton);
  const { id, testings } = child;
  const { data, isLoading } = useTestings();
  const [show, setShow] = useState(false);


  // const [modalActive, setModalActive] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const listPassedTestings = testings.map((testing) =>
    testing?.is_active ? (
      <div>
        <VbmappLink onClick={() =>
        {setShow(true)
          // setModalActive(true)
          setModalContent(testing)
        }
        }
        > {testing.title} </VbmappLink>
    <>
        <Modal scrollable
        show={show}
        onHide={() => setShow(false)}
        size='xl'
        aria-labelledby="example-custom-modal-styling-title"
      >
        <Modal.Body>
             <Modal.Header>
          <Modal.Title id="example-custom-modal-styling-title">
           <h2>{modalContent?.title}</h2>
          </Modal.Title>
        </Modal.Header>
            <br/>
           <ModalContent>
          <h4>Вопросы:</h4>
          {modalContent?.survey_results?.slice(-1).map((question) => (
            <h3>
              {question.user_answers.map((answer) => (
                <h6>
                  &emsp;{question.user_answers.indexOf(answer) + 1}) {answer.question}
                  <br />
                  &emsp;&emsp;Ответ пользователя: {answer.user_answer}
                    {/* ({answer.is_correct? 'Правильно' : 'Неправильно'}) */}
                </h6>
              ))}
              <br /> <h6>
              {question.interpretation_results}
            </h6>
            </h3>
          ))}
        </ModalContent>
        </Modal.Body>
      </Modal>
           </>
        {/* <> */}
        {/*  <Modal active={modalActive} setActive={setModalActive} content={modalContent}/> */}
        {/* </> */}
      </div>
    ) : null,
  );

  const listTestings = data.map((testing) =>
    testing.is_active ? (
      <VbmappLink>
        {' '}
        <a href={`${testing.url}?question_child_id=${id}&question_user_id=${userId}`} target="_blank" rel="noreferrer noopener">
          {testing.title}
        </a>{' '}
      </VbmappLink>
    ) : null,
  );
  const { portrait } = usePortrait();
  const listPortraitTestings = portrait.map((testing) =>
    testing.is_active ? (
      <VbmappLink>
        {' '}
        <a href={`${testing.url}?question_child_id=${id}&question_user_id=${userId}`} target="_blank" rel="noreferrer noopener">
          {testing.title}
        </a>{' '}
      </VbmappLink>
    ) : null,
  );
  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <LeftColumn>
          <Title> Диагностика </Title>
          {isShowVbmappButton && (
            <Link route={VBMAPP.name} params={{ id }}>
              <VbmappLink> Пройти Vbmapp тестирование </VbmappLink>
            </Link>
          )}
          {listTestings}
          {listPortraitTestings}
          <Title> Пройденные тесты </Title>
          {listPassedTestings}
          <Title>Комментарии</Title>
          <FeedbackFeed childId={id} />
          <FeedbackForm childId={id} />
        </LeftColumn>
      )}
    </>
  );
};

export default RightUserInfo;
