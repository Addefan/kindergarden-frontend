import React from 'react';
import { Link } from 'routes';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
// import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';

import { MainContent } from '../kid/components/LeftUserInfo/styled';
// import ParentInfo from './ParentInfo';

import { RoleButton } from './styled';

const ParentPage = () => (
      <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
            <>
            <Link 
              href={{
                  pathname: `/parent`,
              }}
            >
              <RoleButton>Данные матери</RoleButton>
            </Link>
            <Link 
              href={{
                  pathname: `/parent`,
              }}
            >
              <RoleButton>Данные отца</RoleButton>
            </Link>
            </>
        </MainContent>
      </MainWrapper>
    </>
  );


  // const parent = data.parents[0];

  // const { first_name, last_name, patronymic } = parent;
  // const fullName = patronymic ? `${last_name  } ${first_name  } ${patronymic}` : `${first_name  } ${last_name}`;
  
  // console.log(parent);

  // return (
  //   <>
  //     <Header />
  //     <MainWrapper>
  //       <AsideColumn />
  //       <MainContent>
  //         {(isLoading || !first_name) ? <Loader /> : 
  //           <>
  //             <UserInfoCard avatar='/image/img.png' fullName={fullName} />
  //             <ParentInfo parent={parent} />
  //           </>
  //         }
  //       </MainContent>
  //     </MainWrapper>
  //   </>
  // );

export default withAuthSecurity(ParentPage);