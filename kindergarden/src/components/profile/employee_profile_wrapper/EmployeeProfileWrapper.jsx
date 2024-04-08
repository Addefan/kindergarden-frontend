import { useEffect, useState } from "react";

import { getSpecialistApi } from "@/api/state/specialist.js";

import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import EmployeesInfo from "@/components/profile/employees_info/EmployeesInfo.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getEmployeesInfo } from "@/services/employeesInfo.js";
import { getFullName } from "@/services/getFullName.js";
import { useLoaderAndErrors } from "@/hooks/api.js";

const EmployeeProfileWrapper = ({ role }) => {
  const [specialist, setSpecialist] = useState({});
  const [fetchSpecialist, isSpecialistLoading] = useLoaderAndErrors(getSpecialistApi);
  const { user } = specialist;
  const fullName = getFullName(user || {});
  // TODO: redirect to profile edit
  // if (specialistError) Router.push(PROFILE_EDIT.pattern);

  useEffect(() => {
    (async () => {
      const data = await fetchSpecialist();
      setSpecialist(data);
    })();
  }, []);

  return isSpecialistLoading ?
    <Loader /> :
    <>
      {/*TODO: Router Link via button to edit page */}
      {/*<Link passHref route={PROFILE_EDIT.name}>*/}
      {/*  <EditButton> Редактировать </EditButton>*/}
      {/*</Link>*/}
      <UserInfoCard
        email={user?.email}
        roleName={role === "specialist" ? "Специалист" : "Администратор"}
        avatar="/image/img.png"
        fullName={fullName}
      />
      <EmployeesInfo specialist={specialist} data={getEmployeesInfo(specialist)} />
    </>;
};

export default EmployeeProfileWrapper;
