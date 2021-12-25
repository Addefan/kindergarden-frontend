import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import { Link } from 'routes';
import { KID } from 'config/routes';

import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';
import groups from 'config/groups';
import { Children, Group, GroupName, GroupWrapper } from './styled';


const GroupsPage = () => (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          <GroupWrapper>
            {groups.map(({ name, children }) => (
              <Group>
                <GroupName> {name} </GroupName>
                {children.map(({ name: child }, i) => (
                  <Link passHref route={KID.name} params={{ id: 10}}>
                    <Children> {i + 1}. {child} </Children>
                  </Link>
                ))}
              </Group>
            ))}
          </GroupWrapper>
        </MainContent>
      </MainWrapper>
    </>
  );

export default withAuthSecurity(GroupsPage);