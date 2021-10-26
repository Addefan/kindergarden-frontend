import React from "react";
import { Button } from 'react-bootstrap';
import { Link } from 'routes';
import { AUTH } from 'config/routes';

const HomePage = () => (
    <>
        <h1>It is Home Page</h1>
        <Link passHref route={AUTH.name}>
            <Button variant="primary" size="lg">
                Large button
            </Button>
        </Link>
    </>
);

export default HomePage;