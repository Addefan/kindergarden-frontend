import React from "react";
import UserInfoForm from "./UserInfoForm";

const UserInfo = ({ diagnosticInfo, closeFunction }) => {
  const initialValue = {
    full_name: diagnosticInfo?.full_name,
    phone_number: diagnosticInfo?.phone_number,
    email: diagnosticInfo?.email,
    child_age: diagnosticInfo?.child_age,
    reason: diagnosticInfo?.reason,
  };
  return (<UserInfoForm initialValue={initialValue} closeFunction={closeFunction}/>);
};
export default UserInfo