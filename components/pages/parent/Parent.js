import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import { useParent } from 'hooks/state/parent';

import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
import Loader from 'components/shared/atoms/Loader';
// import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';

import { MainContent } from '../kid/components/LeftUserInfo/styled';
// import { useCreateParent } from '../../../hooks/state/parent';
// import ParentInfo from './ParentInfo';

const Parent = () => {
    const { data, isLoading } = useParent({ id: 1 });
    // const { createParent } = useCreateParent();

    if (isLoading) return <Loader />;

    const { parents } = data;
   
    // const parent = data.parents[0];
    // const { first_name, last_name, patronymic } = parent;
    // const fullName = patronymic ? `${last_name  } ${first_name  } ${patronymic}` : `${first_name  } ${last_name}`;

    return (
        <>
          <Header />
          <MainWrapper>
            <AsideColumn />
            <MainContent>
              {parents && parents.length === 0 ? (
                <>Тут должна быть форма</>
              ) : (
                <>
                  Hello
                  {/* <UserInfoCard avatar='/image/img.png' fullName={fullName} />
                  <ParentInfo parent={parent} /> */}
                </>
              )}
            </MainContent>
          </MainWrapper>
        </>
      );
}

export default withAuthSecurity(Parent);