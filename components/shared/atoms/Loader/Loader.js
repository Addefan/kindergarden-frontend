import React from 'react';

import { Wrapper, Title, customSpinnerStyles } from './styled';
import Spinner from '../Spinner';

const Loader = ({ children, testId }) => (
  <Wrapper data-cy={testId} data-testid={testId}>
    <Title>{children}</Title>
    <Spinner customStyles={customSpinnerStyles} />
  </Wrapper>
);

export default Loader;
