import React, {useState} from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';
import { useGroups } from 'hooks/state/groups';
import NotifierProvider from 'contexts/NotifierContext';
import Notifier from 'components/shared/atoms/Notifier/Notifier';

import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Loader from "components/shared/atoms/Loader";
import {DiagnosticResult} from './DiagnosticResults'
import {usePortrait} from "../../../hooks/state/portrait_tests";
import {SelectContainer} from "./styled";
import {Button} from "react-bootstrap";
import DiagnosticsResultsTable from "./DiagnosticsResultsTable";

const DiagnosticsPage = ({ query }) => {
  const { diagnostic: defaultDiagnostic } = query;
  const { group: defaultGroup } = query;
  const { child: defaultChild} = query;

  const { portrait: diagnostics, isLoading: isDiagnosticLoading } = usePortrait();
  const { data: groups, isLoading: isGroupLoading } = useGroups();
  const [selectedDiagnostic, setSelectedDiagnostic] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [selectedChild, setSelectedChild] = useState("");
  const [childrenList, setChildrenList] = useState([]);
  const [searchActivated, setSearchActivated] = useState(false);
  const [searchingItems, setSearchingItems] = useState({diagnostic: "", group: "", child: ""});


  const handleChangeDiagnostic = (event) => {
    if (event.target.value){
      if (event.target.value === "all") {
        setSelectedDiagnostic("all");
        return;
      }

      const id = +event.target.value;
      const newDiagnostic = diagnostics.find((diagnostic) => diagnostic.id === id);

      setSelectedDiagnostic(newDiagnostic);
    } else {
      setSelectedDiagnostic("");
    }
  }

  const handleChangeGroup = (event) => {
    if (event.target.value){
      const id = +event.target.value
      const newGroup = groups.find((group) => group.id === id);

      const { child_set } = newGroup;
      setChildrenList(child_set);
      setSelectedChild("");

      setSelectedGroup(newGroup);
    } else {
      setSelectedGroup("");
    }
  }

  const handleChangeChild = (event) => {
    if (event.target.value){
      const id = +event.target.value;
      const newChild = childrenList.find((child) => child.id === id);

      setSelectedChild(newChild);
    } else {
      setSelectedChild("");
    }
  }

  const activateSearch = () => {
    if (searchingItems === {diagnostic: selectedDiagnostic, group: selectedGroup, child: selectedChild}) {
      return;
    }
    setSearchingItems({diagnostic: selectedDiagnostic, group: selectedGroup, child: selectedChild});
    setSearchActivated(true);
  }
  
  return (
    <NotifierProvider>
      <Header />
      <MainWrapper>
        <div className="container-fluid">
          {!isDiagnosticLoading && !isGroupLoading ? (
              <>
              <SelectContainer className="btn-toolbar mb-3 mt-2">
              <div className="input-group me-2 mb-2" role="group" aria-label="First group">
                {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                <label className="input-group-text btn-group-header" htmlFor="diagnostic">Диагностика</label>
                  <select className="form-select" id="diagnostic" defaultValue={defaultDiagnostic} onChange={handleChangeDiagnostic}>
                    <option value="">Не выбрано</option>
                    <option value="all">Все диагностики</option>
                    {diagnostics.map((diagnostic) => (
                      <option value={diagnostic.id}>{diagnostic.title}</option>
                    ))}
                  </select>
              </div>
              {selectedDiagnostic && (
                  <div className="input-group me-2 mb-2" role="group" aria-label="First group">
                    {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                    <label className="input-group-text btn-group-header" htmlFor="group">Группа</label>
                    <select className="form-select" id="group" defaultValue={defaultGroup} onChange={handleChangeGroup}>
                      <option value="">Не выбрано</option>
                      {groups.map((group) => (
                        <option value={group.id}>{group.name}</option>
                      ))}
                    </select>
                  </div>
              )}
              {selectedDiagnostic && selectedGroup && (
                <>
                  <div className="input-group me-2 mb-2" role="group" aria-label="First group">
                    {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                    <label className="input-group-text btn-group-header" htmlFor="child">Ребенок</label>
                    <select className="form-select" id="child" defaultValue={defaultChild} onChange={handleChangeChild}>
                      <option value="">Не выбрано</option>
                      {childrenList.map((child) => (
                        <option value={child.id}>{child.first_name} {child.last_name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="me-2 mb-2">
                    <Button variant="primary" type="button" onClick={activateSearch}>Найти</Button>
                  </div>
                </>
              )}
            </SelectContainer>
            {searchingItems.diagnostic && searchingItems.diagnostic !== "all" && searchingItems.group && searchingItems.child && searchActivated && (
                  <DiagnosticResult childId={searchingItems.child.id}
                                    diagnosticId={searchingItems.diagnostic.id}
                                    diagnosticLink={searchingItems.diagnostic.url}/>
                  )}
            {searchingItems.diagnostic && searchingItems.diagnostic === "all" && searchingItems.group && searchingItems.child && searchActivated && (
              diagnostics.map((diagnostic) => (
                <div className="mb-4">
                  <b>{diagnostic.title}</b>
                  <DiagnosticResult childId={searchingItems.child.id}
                                    diagnosticId={diagnostic.id}
                                    diagnosticLink={diagnostic.url}/>
                </div>
              ))
            )}
            {searchingItems.diagnostic && searchingItems.group && !searchingItems.child && searchActivated && (
              <DiagnosticsResultsTable groupId={searchingItems.group.id} />
            )}
            </>
          ) : ( <Loader />)}
          
        </div>
      </MainWrapper>
      <Notifier />
    </NotifierProvider>
  )
}

export default withRoutesRules(withAuthSecurity(DiagnosticsPage));