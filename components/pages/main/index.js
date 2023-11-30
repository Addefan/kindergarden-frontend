import React from "react";
import {GridContainer} from "./components/GridContainer";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import Header from "../../shared/moleculs/Header";
import {cards} from "./data/cards";
import withRoutesRules from "../../../hocs/withRoutesRules";


const HomePage = () => (
        <>
            <Header />
            <MainWrapper>
                <GridContainer rows={cards} />
            </MainWrapper>
        </>
    )

export default withRoutesRules(withAuthSecurity(HomePage))