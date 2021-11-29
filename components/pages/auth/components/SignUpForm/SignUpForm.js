import React from 'react';

import SignUpParent from './SignUpParent';
import SignUpExpert from './SignUpExpert';

const SignUpForm = ({ role }) => {
  console.log(role);

  const renderSignUpExpertForm = () => {
    if (role !== 'expert') return null;
    return <SignUpExpert />
  }

  const renderSignUpParentForm = () => {
    if (role !== 'parent') return null;
    return <SignUpParent />
  }

  return (
    <>
      {renderSignUpExpertForm()}
      {renderSignUpParentForm()}
    </>
)}

export default SignUpForm;