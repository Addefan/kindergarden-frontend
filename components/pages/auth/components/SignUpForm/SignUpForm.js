import React from 'react';

import SignUpParent from './SignUpParent';
import SignUpExpert from './SignUpExpert';

const SignUpForm = ({ role, goBack }) => {

  const renderSignUpExpertForm = () => {
    if (role !== 'expert') return null;
    return <SignUpExpert goBack={goBack} />
  }

  const renderSignUpParentForm = () => {
    if (role !== 'parent') return null;
    return <SignUpParent goBack={goBack} />
  }

  return (
    <>
      {renderSignUpExpertForm()}
      {renderSignUpParentForm()}
    </>
)}

export default SignUpForm;