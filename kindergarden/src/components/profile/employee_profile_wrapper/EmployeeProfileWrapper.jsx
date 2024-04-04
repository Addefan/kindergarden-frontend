import { useEffect } from "react";

import { useSpecialist } from "@/hooks/state/specialist.js";

import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import EmployeesInfo from "@/components/profile/employees_info/EmployeesInfo.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getEmployeesInfo } from "@/services/employees_info.js";

const EmployeeProfileWrapper = ({ role }) => {
  const { fetchSpecialist, isSpecialistLoading, specialist } = useSpecialist();
  const { user } = specialist;
  const fullName = user?.patronymic
    ? `${user?.last_name} ${user?.first_name} ${user?.patronymic}`
    : `${user?.first_name} ${user?.last_name}`;
  // TODO: redirect to profile edit
  // if (specialistError) Router.push(PROFILE_EDIT.pattern);

  useEffect(() => {
    fetchSpecialist();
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
