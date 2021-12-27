import React, { useState } from 'react';

import { Link } from 'routes';
import { LOGIN } from 'config/routes';

import { Button } from 'react-bootstrap';
import SignUpForm from './SignUpForm';
import { AuthLink, FormWrapper } from './styled';

const RolesMenu = () => {

    const [clicked, setClicked] = useState(false);
    const [role, setRole] = useState('');

    const onClick = (ev) => {
        const r = ev.currentTarget.dataset.role;
        setRole(r);
        if (r !== '') {
            setClicked(true);
        }
    }

    const goBack = () => {
        setClicked(false);
    }

    return (
        <>
            {clicked ? (
                <SignUpForm role={role} goBack={goBack} />
            ) : (
                <FormWrapper className="roles">
                    <Button variant="primary" data-role="expert" onClick={onClick}>
                        Я специалист
                    </Button>
                    <Button variant="primary" data-role="parent" onClick={onClick}>
                        Я родитель
                    </Button>
                    <br />
                    <p>Уже зарегистрированны?
                    <Link passHref route={LOGIN.name}>
                        <AuthLink>  <br /> Войдите в свой аккаунт! </AuthLink>
                    </Link>
                    </p>
                </FormWrapper>
            )}
        </>
    )
}

export default RolesMenu;