import React from 'react';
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
import { ModalContent} from '../Modal/styled';
import {useVbMappData} from "../../../../../hooks/state/vbmapp";

const RightUserInfo = ({ child, userId }) => {
  const isShowVbmappButton = userHasAccess({ role: window.localStorage.getItem('role') }, showVbmappButton);
  const { id, testings } = child;
  const { data, isLoading } = useTestings();
  const { vbmapps } = useVbMappData({ child_id: id, id: null });
  let firstLevel = <></>;
  let secondLevel = <></>;
  let thirdLevel = <></>;

  let last_vbmapp_interpretations = Object.values(vbmapps);
  if (last_vbmapp_interpretations.length > 0) {
    last_vbmapp_interpretations = last_vbmapp_interpretations[last_vbmapp_interpretations.length - 1];
    last_vbmapp_interpretations = last_vbmapp_interpretations.interpretations;
    if (last_vbmapp_interpretations.level_1) {
      firstLevel = (<div><h5>Первый уровень Vbmapp</h5>
        <ModalContent>
          {last_vbmapp_interpretations.level_1}
        </ModalContent>
        <br/>
      </div>);
    }
    if (last_vbmapp_interpretations.level_2) {
      secondLevel = (<div>
        <h5>
          Второй уровень Vbmapp
        </h5>
        <ModalContent>
          {last_vbmapp_interpretations.level_2}
        </ModalContent>
        <br/>
      </div>);
    }
    if (last_vbmapp_interpretations.level_3) {
      thirdLevel = (<div>
        <h5>
          Третий уровень Vbmapp
        </h5>
        <ModalContent>
          {last_vbmapp_interpretations.level_3}
        </ModalContent>
        <br/>
      </div>);
    }

  }

  const listPassedTestings = testings.map((testing) =>
     testing?.is_active ? (
      <div>
          <h5>
              {testing.title}
          </h5>
          {testing?.survey_results?.slice(-1).map((question) => (
              <ModalContent>
                  {question.interpretation_results}
              </ModalContent>
          ))}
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
          <Title> Заключение </Title>
          {firstLevel}
          {secondLevel}
          {thirdLevel}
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
