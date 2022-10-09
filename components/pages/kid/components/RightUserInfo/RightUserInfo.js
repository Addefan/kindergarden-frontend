import React, {useState} from 'react';
import { VBMAPP } from 'config/routes';
import { Link } from 'routes';
import userHasAccess from 'roles/userHasAccess';
import { showVbmappButton } from 'roles/rules/pages';
import FeedbackFeed from 'components/shared/moleculs/FeedbackFeed';
import { LeftColumn, Title, VbmappLink } from './styled';
import FeedbackForm from '../FeedbackForm';
import { useTestings } from '../../../../../hooks/state/testings';
import { usePortrait } from '../../../../../hooks/state/portrait_tests';
import Loader from '../../../../shared/atoms/Loader';
import Modal from "../Modal";

const RightUserInfo = ({ child, userId }) => {
  const isShowVbmappButton = userHasAccess({ role: window.localStorage.getItem('role') }, showVbmappButton);
  const { id, testings } = child;
  const { data, isLoading } = useTestings();
  console.log(data);
  console.log(child);

  const [modalActive, setModalActive] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const listPassedTestings = testings.map((testing) =>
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
