import React from 'react';
import Link from 'routes';
import { VbmappLink } from '../RightUserInfo/styled';

const Testings = ({ testings }) => (
  <>
    {testings.map((testing) => (
      <Link
        href={testing.url}
        passHref
      >
        <VbmappLink> {testing.title} </VbmappLink>
      </Link>
    ))}
  </>
);

export default Testings;
