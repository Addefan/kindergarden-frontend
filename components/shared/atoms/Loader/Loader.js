import React from 'react';

import { Wrapper, Title, customSpinnerStyles } from './styled';
import Spinner from '../Spinner';

const Loader = ({ children }) => (
  <Wrapper>
    <Title>{children}</Title>
    <Spinner customStyles={customSpinnerStyles} />
  </Wrapper>
);

export default Loader;
