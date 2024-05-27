import { useEffect, useState } from "react";
import { Title } from "@/components/child_profile/styled.js";
import clsx from "clsx";
import isEmpty from "lodash/isEmpty.js";
import { getFullName } from "@/services/getFullName.js";
import { createSearchParams, Link, useSearchParams } from "react-router-dom";
import { CHILD_PROFILE } from "@/router/index.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getAnamnesisApi, getCertificateApi, getChildByIdApi } from "@/api/state/child.js";
import ChildForm from "@/components/child_profile/ChildForm.jsx";
import CertificateForm from "@/components/child_profile/certificate_form/CertificateForm.jsx";
import AnamnesisForm from "@/components/child_profile/anamnesis_form/AnamnesisForm.jsx";
import ScanForm from "@/components/child_profile/scan_form/ScanForm.jsx";

const childTabs = {
  INFO: "info",
  CERTIFICATE: "certificate",
  ANAMNESIS: "anamnesis",
  SCAN: "scan",
};

const ChildProfile = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const id = searchParams.get("id");
  const view = searchParams.get("view");

  const [child, setChild] = useState({});
  const [getChildById, isChildLoading] = useLoaderAndErrors(getChildByIdApi);
  useEffect(() => {
    (async () => {
      const response = await getChildById({ id });
      setChild(response);
    })();
  }, [id]);

  const [anamnesis, setAnamnesis] = useState({});
  const [getAnamnesis] = useLoaderAndErrors(getAnamnesisApi);
  useEffect(() => {
    (async () => {
      const response = await getAnamnesis({ id });
      setAnamnesis(response || anamnesis);
    })();
  }, [id]);

  const [certificate, setCertificate] = useState({});
  const [getCertificate] = useLoaderAndErrors(getCertificateApi);
  useEffect(() => {
    (async () => {
      const response = await getCertificate({ id });
      setCertificate(response || certificate);
    })();
  }, [id]);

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
    if (!child.id) {
      return;
    }

    setSearchParams({
      id: child.id,
      view: childTabs.INFO,
    });
  }, [child.id]);

  return (
    <>
      <Title>{isChildLoading ? "Загрузка..." : getFullName(child)}</Title>
      <ul className="nav nav-pills nav-justified mb-2">
        <li className="nav-item">
          <Link to={{ pathname: CHILD_PROFILE.path, search: `?${createSearchParams({ id, view: childTabs.INFO })}` }}>
            <a className={clsx("nav-link", view === childTabs.INFO && "active primary")}>Информация</a>
          </Link>
        </li>
        <li className="nav-item">
          <Link
            to={{
              pathname: CHILD_PROFILE.path,
              search: `?${createSearchParams({ id, view: childTabs.CERTIFICATE })}`,
            }}
          >
            <a className={clsx("nav-link", view === childTabs.CERTIFICATE && "active primary")}>
              Свидетельство о рождении
            </a>
          </Link>
        </li>
        <li className="nav-item">
          <Link
            to={{ pathname: CHILD_PROFILE.path, search: `?${createSearchParams({ id, view: childTabs.ANAMNESIS })}` }}
          >
            <a className={clsx("nav-link", view === childTabs.ANAMNESIS && "active primary")}>Анамнез</a>
          </Link>
        </li>
        <li className="nav-item">
          <Link to={{ pathname: CHILD_PROFILE.path, search: `?${createSearchParams({ id, view: childTabs.SCAN })}` }}>
            <a className={clsx("nav-link", view === childTabs.SCAN && "active primary")}>Скан ПМПК</a>
          </Link>
        </li>
      </ul>
      {!isEmpty(child) && renderContent()}
    </>
  );
};

export default ChildProfile;
