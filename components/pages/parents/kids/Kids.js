/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useState } from 'react';
import { useProfile } from 'hooks/state/profile';

import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import Loader from 'components/shared/atoms/Loader';
import FeedbackFeed from 'components/shared/moleculs/FeedbackFeed';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled'; // TODO move to shared
import VisitCalendar from './VisitCalendar';
import { Title } from './styled';


const KidsPage = () => {

  const { profile, isLoading } = useProfile();

  const { child_set } = profile;

  const [selectedChild, setSelectedChild] = useState({});

  const handleChangeChild = (event) => {
    const findChild = child_set.find((childEl) => childEl.id === +event.target.value);
    if (findChild) {
      setSelectedChild(findChild);
    }
  }

  if (isLoading || typeof child_set === 'undefined') return <Loader />;

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="container">
            <div className="btn-toolbar mb-3 mt-2">
                <div className="input-group me-2" role="group" aria-label="First group">
                    <label className="input-group-text btn-group-header" htmlFor="child">Ребенок</label>
                    <select className="form-select" id="child" onChange={handleChangeChild}>
                      <option value={undefined} selected={!selectedChild}>Не выбрано</option>
                      {child_set.map((childEl) => (
                        <option key={childEl.id} value={childEl.id} selected={+selectedChild.id === childEl.id}>{childEl.first_name} {childEl.last_name}</option>
                      ))}
                    </select>
                </div>
                    
            </div>

            <h2>Посещаемость</h2>
            <div>
            {Object.keys(selectedChild).length !== 0 ? (
              <>
                <VisitCalendar
                  child={selectedChild}
                  group={selectedChild.group}
                />
                <Title className="mt-8">Комментарии</Title>
                <FeedbackFeed childId={selectedChild.id} />
              </>
            ) : (
              <h1>Ребенок не выбран</h1>
            )}
            </div>
          </div>
        </MainContent>
      </MainWrapper>
    </>
  );
};

KidsPage.displayName = 'KidsPage';

export default withRoutesRules(withAuthSecurity(KidsPage));