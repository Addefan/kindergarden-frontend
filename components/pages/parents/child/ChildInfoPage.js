import React, { useEffect } from "react";
import clsx from "clsx";
import { Router, Link } from "routes";
import isEmpty from "lodash/isEmpty";

import { useChildById, useAnamnesis, useCertificate } from "hooks/state/child";
import { getFullName } from "utils/getFullName";

import NotifierProvider from "contexts/NotifierContext";
import Notifier from "components/shared/atoms/Notifier";
import Header from "components/shared/moleculs/Header";
import { CHILD_PROFILE } from "config/routes";
import ChildForm from "./ChildForm";
import { Title } from "./styled";
import CertificateForm from "./CertificateForm";
import AnamnesisForm from "./AnamnesisForm";
import ScanForm from "./ScanForm";

const childTabs = {
  INFO: "info",
  CERTIFICATE: "certificate",
  ANAMNESIS: "anamnesis",
  SCAN: "scan",
};

const ChildInfoPage = ({ query }) => {
  const { id, view } = query;
  const { child, isLoading } = useChildById({ id });
  const { anamnesis } = useAnamnesis({ id });
  const { certificate } = useCertificate({ id });

  const renderContent = () => {
    switch (view) {
      case childTabs.INFO: {
        return <ChildForm child={child} />;
      }
      case childTabs.CERTIFICATE: {
        return <CertificateForm child={child} certificate={certificate} />;
      }
      case childTabs.ANAMNESIS: {
        return <AnamnesisForm child={child} anamnesis={anamnesis} />;
      }
      case childTabs.SCAN: {
        return <ScanForm child={child} />;
      }
      default:
        return <></>;
    }
  };

  useEffect(() => {
    Router.push({
      pathname: CHILD_PROFILE.pattern,
      query: {
        id: child.id,
        view: childTabs.INFO,
      },
    });
  }, [child.id]);

  return (
    <>
      <NotifierProvider>
        <Header />
        <Notifier />
        <div className="container">
          <Title>{isLoading ? "Загрузка..." : getFullName(child)}</Title>

          <ul className="nav nav-pills nav-justified mb-2">
            <li className="nav-item">
              <Link route={CHILD_PROFILE.name} params={{ id, view: childTabs.INFO }}>
                <a className={clsx("nav-link", view === childTabs.INFO && "active primary")}>Информация</a>
              </Link>
            </li>
            <li className="nav-item">
              <Link route={CHILD_PROFILE.name} params={{ id, view: childTabs.CERTIFICATE }}>
                <a className={clsx("nav-link", view === childTabs.CERTIFICATE && "active primary")}>
                  Свидетельство о рождении
                </a>
              </Link>
            </li>
            <li className="nav-item">
              <Link route={CHILD_PROFILE.name} params={{ id, view: childTabs.ANAMNESIS }}>
                <a className={clsx("nav-link", view === childTabs.ANAMNESIS && "active primary")}>Анамнез</a>
              </Link>
            </li>
            <li className="nav-item">
              <Link route={CHILD_PROFILE.name} params={{ id, view: childTabs.SCAN }}>
                <a className={clsx("nav-link", view === childTabs.SCAN && "active primary")}>Скан ПМПК</a>
              </Link>
            </li>
          </ul>
          {!isEmpty(child) && renderContent()}
        </div>
      </NotifierProvider>
    </>
  );
};

export default ChildInfoPage;
