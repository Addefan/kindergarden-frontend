import { useEffect, useState } from "react";

import { getSpecialistApi } from "@/api/state/specialist.js";

import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import EmployeesInfo from "@/components/profile/employees_info/EmployeesInfo.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getEmployeesInfo } from "@/services/employeesInfo.js";
import { getFullName } from "@/services/getFullName.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { Link, useNavigate } from "react-router-dom";
import { PROFILE_EDIT } from "@/router/index.jsx";
import { EditButton } from "@/components/profile/employee_profile_wrapper/styled.js";

const EmployeeProfileWrapper = ({ role }) => {
  const navigate = useNavigate();
  const [specialist, setSpecialist] = useState({});
  const [fetchSpecialist, isSpecialistLoading, specialistErrors] = useLoaderAndErrors(getSpecialistApi);
  const { user } = specialist;
  const fullName = getFullName(user || {});

  if (specialistErrors) navigate(PROFILE_EDIT.path);

  useEffect(() => {
    (async () => {
      const data = await fetchSpecialist();
      setSpecialist(data || specialist);
    })();
  }, []);

  return isSpecialistLoading ?
    <Loader /> :
    <>
      <Link to={PROFILE_EDIT.path}>
        <EditButton> Редактировать </EditButton>
      </Link>
      <UserInfoCard
        email={user?.email}
        roleName={role === "specialist" ? "Специалист" : "Администратор"}
        avatar={user?.photo_url}
        fullName={fullName}
      />
      <EmployeesInfo specialist={specialist} data={getEmployeesInfo(specialist)} />
    </>;
};

export default EmployeeProfileWrapper;
