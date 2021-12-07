import React, { useState, useEffect } from 'react';
import { StyledInput, StyledTextarea } from './styled';

const EditValue = ({ initialValue, isEdit, isTextArea, setDataState, data }) => {
  const [currentValue, setValue] = useState(initialValue);
  const handleChange = event => {
    const { value } = event?.target;
    setValue(value);
  };

  console.log(data)

  useEffect(() => {
    if(!isEdit && data) {
      setDataState(data?.map(item => item.initialValue === initialValue ? !currentValue ? false : { ...item, initialValue: currentValue } : item).filter(Boolean));
    }
  }, [isEdit]);

  return(
    isEdit ? isTextArea ? <StyledTextarea defaultValue={currentValue} onChange={handleChange} /> : <StyledInput defaultValue={currentValue} onChange={handleChange} /> : <>{currentValue}</>
  )
};

export default EditValue;