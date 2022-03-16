import React from "react";
import { useSpecialist } from 'hooks/state/employee';

import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import EmployeesInfo from 'components/pages/employees/components/EmployeesInfo';
import { EmployeeInfo } from 'components/pages/employees';
import Loader from 'components/shared/atoms/Loader';

const EmployeeProfileWrapper = ({ role }) => {
  const { specialist, isLoading } = useSpecialist();
  const { user } = specialist;
  const fullName = user?.patronymic ? `${user?.last_name  } ${user?.first_name  } ${user?.patronymic}` : `${user?.first_name} ${user?.last_name}`;

  return (
    <>
      {isLoading &&  <Loader />}

      {!isLoading && (
        <>
          <UserInfoCard email={user?.email} roleName={role === 'specialist' ? "Специалист" : "Администратор" } avatar='/image/img.png' fullName={fullName} />
          <EmployeesInfo data={EmployeeInfo} />
        </>
      )}
    </>
  );
}

export default EmployeeProfileWrapper;