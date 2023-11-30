import React from "react";
import withAuthSecurity from 'hocs/withAuthSecurity';
import withOAuthFinish from 'hocs/withOAuthFinish';
import {GridContainer} from "./components/GridContainer";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import Header from "../../shared/moleculs/Header";
import {cards} from "./data/cards";

const HomePage = () => (
        <>
            <Header />
            <MainWrapper>
                <GridContainer rows={cards} />
            </MainWrapper>
        </>
    )

export default withOAuthFinish(withAuthSecurity(HomePage));
