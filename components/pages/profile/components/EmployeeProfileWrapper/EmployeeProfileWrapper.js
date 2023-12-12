import React from "react";

import { Router, Link } from "routes";
import { PROFILE_EDIT, PROFILE_EVENTS } from "config/routes";
import { useSpecialist } from "hooks/state/employee";

import UserInfoCard from "components/shared/moleculs/UserInfoCard";
import EmployeesInfo from "components/pages/employees/components/EmployeesInfo";
import { EmployeeInfo } from "components/pages/employees";
import Loader from "components/shared/atoms/Loader";

import { EditButton } from "./styled";

const EmployeeProfileWrapper = ({ role }) => {
  const { specialist, isLoading, hasData } = useSpecialist();
  const { user } = specialist;
  const fullName = user?.patronymic
    ? `${user?.last_name} ${user?.first_name} ${user?.patronymic}`
    : `${user?.first_name} ${user?.last_name}`;
  if (!hasData) Router.push(PROFILE_EDIT.pattern);

  return (
    <>
      {isLoading && <Loader />}

      {!isLoading && (
        <>
          <Link passHref route={PROFILE_EDIT.name}>
            <EditButton> Редактировать </EditButton>
          </Link>
          <Link passHref route={PROFILE_EVENTS.pattern}>
            Мероприятия
          </Link>
          <UserInfoCard
            email={user?.email}
            roleName={role === "specialist" ? "Специалист" : "Администратор"}
            avatar="/image/img.png"
            fullName={fullName}
          />
          <EmployeesInfo specialist={specialist} data={EmployeeInfo(specialist)} />
        </>
      )}
    </>
  );
};

export default EmployeeProfileWrapper;
