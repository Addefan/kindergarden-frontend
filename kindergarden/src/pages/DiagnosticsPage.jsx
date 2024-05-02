import { useState } from "react";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";

// TODO replace Header inside new app
// import Header from "components/shared/moleculs/Header/index.js";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { Button } from "react-bootstrap";
import { SelectContainer } from "@/components/diagnostics/styled.js";
import ChildrenDiagnosticsMatrixTable from "@/components/diagnostics/ChildrenDiagnosticsMatrixTable.jsx";
import ChildDiagnosticsTable from "@/components/diagnostics/ChildDiagnosticsTable.jsx";
import ChildDiagnosticTable from "@/components/diagnostics/ChildDiagnosticTable.jsx";
import ChildrenDiagnosticTable from "@/components/diagnostics/ChildrenDiagnosticTable.jsx";
import ChildrenVbmappTable from "@/components/diagnostics/ChildrenVbmappTable.jsx";
import ChildVbmappTable from "@/components/diagnostics/ChildVbmappTable.jsx";
import { specialDiagnosticsChoices } from "@/services/diagnostics.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getDiagnosticsApi } from "@/api/state/diagnostics.js";
import { getGroups } from "@/api/state/groups.js";

const DiagnosticsPage = ({ query }) => {
  const { diagnostic: defaultDiagnostic } = query;
  const { group: defaultGroup } = query;
  const { child: defaultChild } = query;

  const { diagnostics, isLoading: isDiagnosticLoading } = useLoaderAndErrors(getDiagnosticsApi);
  const { data: groups, isLoading: isGroupLoading } = useLoaderAndErrors(getGroups);
  const [selectedDiagnostic, setSelectedDiagnostic] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [selectedChild, setSelectedChild] = useState("");
  const [childrenList, setChildrenList] = useState([]);
  const [searchActivated, setSearchActivated] = useState(false);
  const [searchingItems, setSearchingItems] = useState({ diagnostic: "", group: "", child: "" });

  const handleChangeDiagnostic = (event) => {
    if (event.target.value) {
      if (specialDiagnosticsChoices.includes(event.target.value)) {
        setSelectedDiagnostic(event.target.value);
        return;
      }

      const id = +event.target.value;
      const newDiagnostic = diagnostics.find((diagnostic) => diagnostic.id === id);

      setSelectedDiagnostic(newDiagnostic);
    } else {
      setSelectedDiagnostic("");
    }
  };

  const handleChangeGroup = (event) => {
    if (event.target.value) {
      const id = +event.target.value;
      const newGroup = groups.find((group) => group.id === id);

      const { child_set } = newGroup;
      setChildrenList(child_set);

      setSelectedGroup(newGroup);
    } else {
      setSelectedGroup("");
    }
    setSelectedChild("");
  };

  const handleChangeChild = (event) => {
    if (event.target.value) {
      const id = +event.target.value;
      const newChild = childrenList.find((child) => child.id === id);

      setSelectedChild(newChild);
    } else {
      setSelectedChild("");
    }
  };

  const activateSearch = () => {
    setSearchingItems({ diagnostic: selectedDiagnostic, group: selectedGroup, child: selectedChild });
    setSearchActivated(true);
  };

  return (
    <>
      {/*<Header />*/}
      <MainWrapper>
        <div className="container-fluid">
          {!isDiagnosticLoading && !isGroupLoading ? (
            <>
              <SelectContainer className="btn-toolbar mb-3 mt-2">
                <div className="input-group me-2 mb-2" role="group" aria-label="First group">
                  {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                  <label className="input-group-text btn-group-header" htmlFor="diagnostic">
                    Диагностика
                  </label>
                  <select
                    className="form-select"
                    id="diagnostic"
                    defaultValue={defaultDiagnostic}
                    onChange={handleChangeDiagnostic}
                  >
                    <option value="">Не выбрано</option>
                    <option value="all">Все диагностики</option>
                    <option value="vbmapp">VB-MAPP</option>
                    {diagnostics.map((diagnostic) => (
                      <option key={diagnostic.id} value={diagnostic.id}>
                        {diagnostic.name}
                      </option>
                    ))}
                  </select>
                </div>
                {selectedDiagnostic && (
                  <div className="input-group me-2 mb-2" role="group" aria-label="First group">
                    {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                    <label className="input-group-text btn-group-header" htmlFor="group">
                      Группа
                    </label>
                    <select className="form-select" id="group" defaultValue={defaultGroup} onChange={handleChangeGroup}>
                      <option value="">Не выбрано</option>
                      {groups.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                {selectedDiagnostic && selectedGroup && (
                  <>
                    <div className="input-group me-2 mb-2" role="group" aria-label="First group">
                      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                      <label className="input-group-text btn-group-header" htmlFor="child">
                        Ребенок
                      </label>
                      <select
                        className="form-select"
                        id="child"
                        defaultValue={defaultChild}
                        onChange={handleChangeChild}
                      >
                        <option value="">Не выбрано</option>
                        {childrenList.map((child) => (
                          <option key={child.id} value={child.id}>
                            {child.first_name} {child.last_name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="me-2 mb-2">
                      <Button variant="primary" type="button" onClick={activateSearch}>
                        Найти
                      </Button>
                    </div>
                  </>
                )}
              </SelectContainer>
              {/* TODO какие-то громостские условия... */}
              {searchingItems.diagnostic &&
                !specialDiagnosticsChoices.includes(searchingItems.diagnostic) &&
                searchingItems.group &&
                searchingItems.child &&
                searchActivated && (
                  <ChildDiagnosticTable child={searchingItems.child} diagnostic={searchingItems.diagnostic} />
                )}
              {searchingItems.diagnostic &&
                !specialDiagnosticsChoices.includes(searchingItems.diagnostic) &&
                searchingItems.group &&
                !searchingItems.child &&
                searchActivated && (
                  <ChildrenDiagnosticTable group={searchingItems.group} diagnostic={searchingItems.diagnostic} />
                )}
              {searchingItems.diagnostic === "vbmapp" &&
                searchingItems.group &&
                searchingItems.child &&
                searchActivated && <ChildVbmappTable child={searchingItems.child} />}
              {searchingItems.diagnostic === "vbmapp" &&
                searchingItems.group &&
                !searchingItems.child &&
                searchActivated && <ChildrenVbmappTable group={searchingItems.group} />}
              {searchingItems.diagnostic === "all" &&
                searchingItems.group &&
                searchingItems.child &&
                searchActivated && <ChildDiagnosticsTable child={searchingItems.child} diagnostics={diagnostics} />}
              {searchingItems.diagnostic === "all" &&
                searchingItems.group &&
                !searchingItems.child &&
                searchActivated && (
                  <ChildrenDiagnosticsMatrixTable group={searchingItems.group} diagnostics={diagnostics} />
                )}
            </>
          ) : (
            <Loader />
          )}
        </div>
      </MainWrapper>
   </>
  );
};

export default withRoutesRules(withAuthSecurity(DiagnosticsPage));
