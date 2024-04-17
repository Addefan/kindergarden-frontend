import { useContext, useState } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { ChildInfoContainer } from "@/components/parent_kids/styled.js";
import VisitCalendar from "@/components/parent_kids/VisitCalendar.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";

const KidsAttendance = () => {
  const { profile, isProfileLoading } = useContext(AuthContext);
  const { child_set } = profile;

  const [selectedChild, setSelectedChild] = useState({});
  const handleChangeChild = async (event) => {
    const findChild = child_set.find((childEl) => childEl.id === +event.target.value);
    if (findChild) {
      setSelectedChild(findChild);
    }
  };

  return isProfileLoading ?
    <Loader /> :
    <>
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
            {Object.keys(selectedChild).length ?
              <VisitCalendar child={selectedChild} group={selectedChild.group} /> :
              <h1>Ребенок не выбран</h1>
            }
          </div>
        </ChildInfoContainer>
      </div>
    </>;
};

export default withRoutesRules(withAuthSecurity(KidsAttendance));