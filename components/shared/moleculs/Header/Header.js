import React  from 'react';
import { Link, Router } from 'routes';
import { HOME, LOGIN, PARENT_PROFILE } from 'config/routes';
import { Navbar } from 'react-bootstrap';
import { useLogOut } from 'hooks/action/auth';
import SearchInput from 'components/shared/atoms/SearchInput';
import { HeaderContainer, Title, StyledNavbar, Logout } from './styled';

export const Header = () => {
 const onChange = () => {}
  const { logout } = useLogOut();

 const onSubmit = () => {
    Router.push(LOGIN.pattern)
  }

  // TODO EMLOYEES-PROFILE
  return (
    <StyledNavbar bg="white" sticky="top">
      <HeaderContainer>
        <Link passHref route={HOME.pattern}>
          <Title> Детский сад КФУ &quot;Мы Вместе&quot; </Title>
        </Link>
        <Navbar.Collapse className="justify-content-end">
          <SearchInput onChange={onChange} placeholder='Поиск по воспитанникам' />
          <Navbar.Text>
            <Link passHref route={PARENT_PROFILE.name}>
              <Logout>Личный кабинет </Logout>
            </Link>
          </Navbar.Text>
          <Navbar.Text>
            <Logout onClick={() => logout({onSubmit})}>Выйти </Logout>
          </Navbar.Text>
        </Navbar.Collapse>
      </HeaderContainer>
    </StyledNavbar>
  )
};

export default Header;