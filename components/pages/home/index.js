import React from "react";
import withAuthSecurity from 'hocs/withAuthSecurity';
import withOAuthFinish from 'hocs/withOAuthFinish';
import {GridContainer} from "./components/GridContainer";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import NotifierProvider from "../../../contexts/NotifierContext";
import Header from "../../shared/moleculs/Header";
import {cards} from "./data/cards";

const HomePage = () => {
    return (
        <NotifierProvider>
            <Header />
            <MainWrapper>
                <GridContainer rows={cards} />
            </MainWrapper>
        </NotifierProvider>
    )
}

export default withOAuthFinish(withAuthSecurity(HomePage));
