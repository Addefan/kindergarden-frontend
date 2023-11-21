import React from 'react';
import Header from 'components/shared/moleculs/Header';
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";

const ConsultationsPage = () => {
    return (
        <>
            <Header/>
            <div>
                <p>Hello</p>
            </div>
        </>
    );
};

export default withRoutesRules(withAuthSecurity(ConsultationsPage));