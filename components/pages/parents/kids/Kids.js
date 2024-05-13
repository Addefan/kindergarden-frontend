import React, { useState } from "react";
import { useProfile } from "hooks/state/profile";
import { Chart as ChartJS, RadialLinearScale, ArcElement, Tooltip, Legend } from "chart.js";

import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";

import Header from "components/shared/moleculs/Header";
import Loader from "components/shared/atoms/Loader";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled"; // TODO move to shared
// import Modal from 'react-bootstrap/Modal';
import VisitCalendar from "./VisitCalendar";
import { ChildInfoContainer } from "./styled";
// import {VbmappLink} from "../../kid/components/right_user_info/styled";

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const KidsPage = () => {
  const { profile, isLoading } = useProfile();

  const { child_set } = profile;

  const [selectedChild, setSelectedChild] = useState({});

  const handleChangeChild = async (event) => {
    const findChild = child_set.find((childEl) => childEl.id === +event.target.value);
    if (findChild) {
      setSelectedChild(findChild);
    }
  };
  // const listTestings = childTestings?.map((testing) =>
  //   testing?.is_active ? (
  //     <div>
  //        <VbmappLink onClick={() => {
  //          setModalActive(true)
  //          setModalContent(testing)
  //        }}
  //        > {testing.title} </VbmappLink>
  //        <>
  //          <Modal active={modalActive} setActive={setModalActive} content={modalContent}/>
  //        </>
  //      </div>
  // ) : null,
  // );

  if (isLoading || typeof child_set === "undefined") return <Loader />;

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="container">
            <div className="btn-toolbar mb-3 mt-2">
              <div className="input-group me-2" role="group" aria-label="First group">
                {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                <label className="input-group-text btn-group-header" htmlFor="child">
                  Ребенок
                </label>
                <select className="form-select" id="child" onChange={handleChangeChild}>
                  <option value={undefined} selected={!selectedChild}>
                    Не выбрано
                  </option>
                  {child_set.map((childEl) => (
                    <option key={childEl.id} value={childEl.id} selected={+selectedChild.id === childEl.id}>
                      {childEl.first_name} {childEl.last_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <ChildInfoContainer>
              <h2>Посещаемость</h2>
              <div>
                {Object.keys(selectedChild).length ? (
                  <>
                    <VisitCalendar child={selectedChild} group={selectedChild.group} />
                  </>
                ) : (
                  <h1>Ребенок не выбран</h1>
                )}
              </div>
              {/* {childTestings.length > 0 ?* /}
              {/*    <div> */}
              {/*    <h2>Тестирования</h2>* /}
              {/*{listTestings} */}
              {/*    </div> : */}
              {/*    null */}
              {/* } */}
            </ChildInfoContainer>
          </div>
        </MainContent>
      </MainWrapper>
    </>
  );
};

KidsPage.displayName = "KidsPage";

export default withRoutesRules(withAuthSecurity(KidsPage));
