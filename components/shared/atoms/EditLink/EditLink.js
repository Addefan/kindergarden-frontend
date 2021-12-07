import React from 'react';
import { StyledEditLink } from './styled';

const EditLink = ({ onClick }) => (
  <StyledEditLink onClick={onClick}> Редактировать </StyledEditLink>
)

export default EditLink;
