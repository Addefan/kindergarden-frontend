import React, { useEffect, useState } from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';
import { useParent } from 'hooks/state/parent';

import Header from 'components/shared/moleculs/Header';
import Loader from 'components/shared/atoms/Loader';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';

import isEmpty from 'lodash/isEmpty';
import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import ParentInfo from './ParentInfo';
import ParentForm from './components/ParantForm';


const Parent = ({ query }) => {
  const { name } = query;
  const userId = localStorage.getItem("user_id");

  const [loading, setLoading] = useState(true);
  const [currentParent, setCurrentParent] = useState({});

  const { parents, isLoading } = useParent({ id: userId });

  useEffect(() => {
    const parent = name === 'mother' ? parents.find(({role}) => role === 'Мать') : parents.find(({role}) => role === 'Отец');
    if(parent) setCurrentParent(parent)
    if(!isLoading) setLoading(false)
  }, [parents]);

  const { first_name, last_name, patronymic } = currentParent;
  const fullName = patronymic ? `${last_name  } ${first_name  } ${patronymic}` : `${first_name  } ${last_name}`;

return (
  <>
    <Header />
    <MainWrapper>
      <MainContent>
        {isLoading && <Loader />}
        {!isLoading && !loading &&  (isEmpty(currentParent)  ? (
          <>
            <ParentForm role={name === 'mother' ? 'Мать' : 'Отец'} />
          </>
          ) : (
          <>
             <UserInfoCard roleName="Родитель" avatar='/image/img.png' fullName={fullName} />
             <ParentInfo parent={currentParent} />
          </>
        ))}
      </MainContent>
    </MainWrapper>
  </>
);
}

export default withRoutesRules(withAuthSecurity(Parent));