import React from 'react';
import { Link } from 'routes';
import { HOME } from 'config/routes';
import { Navbar } from 'react-bootstrap';
import SearchInput from 'components/shared/atoms/SearchInput';
import { HeaderContainer, Title, StyledNavbar, Logout } from './styled';

export const DashboardHeader = () => {
 const onChange = () => {}

  return (
    <StyledNavbar bg="white" sticky="top">
      <HeaderContainer>
        <Link passHref route={HOME.pattern}>
          <Title> Детский сад КФУ &quot;Мы Вместе&quot; </Title>
        </Link>
        <Navbar.Collapse className="justify-content-end">
          <SearchInput onChange={onChange} placeholder='Поиск по воспитанникам' />
          <Navbar.Text>
            <Logout>Выйти </Logout>
          </Navbar.Text>
        </Navbar.Collapse>
      </HeaderContainer>
    </StyledNavbar>
  )
};

export default DashboardHeader;