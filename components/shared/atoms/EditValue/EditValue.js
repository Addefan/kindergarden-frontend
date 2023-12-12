import React, { useState, useEffect } from "react";
import { StyledInput, StyledTextarea } from "./styled";

const EditValue = ({ initialValue, isEdit, isTextArea, setState, state, valueKey, action }) => {
  const [currentValue, setValue] = useState(initialValue);
  const handleChange = (event) => {
    const { value } = event?.target;
    setValue(value);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(async () => {
    if (initialValue !== currentValue) {
      if (valueKey) {
        setState({ ...state, [valueKey]: currentValue });
        await action({ ...state, [valueKey]: currentValue });
      }
    }
  }, [action, currentValue, initialValue, isEdit, setState, state, valueKey]);

  return isEdit ? (
    isTextArea ? (
      <StyledTextarea defaultValue={currentValue} onChange={handleChange} />
    ) : (
      <StyledInput defaultValue={currentValue} onChange={handleChange} />
    )
  ) : (
    <>{currentValue}</>
  );
};

export default EditValue;
