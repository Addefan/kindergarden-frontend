import React from "react";
import { Button } from 'react-bootstrap';
import { Link } from 'routes';
import { LOGIN } from 'config/routes';
import withAuthSecurity from 'hocs/withAuthSecurity';

const HomePage = () => (
    <>
        <h1>It is Home Page</h1>
        <Link passHref route={LOGIN.name}>
            <Button variant="primary" size="lg">
                Login
            </Button>
        </Link>
    </>
);

export default withAuthSecurity(HomePage);