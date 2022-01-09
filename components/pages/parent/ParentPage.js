import React from 'react';
import { useParent } from 'hooks/state/parent';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import Loader from 'components/shared/atoms/Loader';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';

import { MainContent } from '../kid/components/LeftUserInfo/styled';
import ParentInfo from './ParentInfo';

const ParentPage = ({ query }) => {
  const { parent, isLoading } = useParent({ id: query.id });
  const { first_name, last_name, patronymic } = parent;
  const fullName = patronymic ? `${last_name  } ${first_name  } ${patronymic}` : `${first_name  } ${last_name}`;
  
  return (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          {(isLoading || !first_name) ? <Loader /> : 
            <>
              <UserInfoCard avatar='/image/img.png' fullName={fullName} />
              <ParentInfo parent={parent} />
            </>
          }
        </MainContent>
      </MainWrapper>
    </>
  );
}
export default withAuthSecurity(ParentPage);