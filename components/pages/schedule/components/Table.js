import React from "react";
import Header from 'components/shared/moleculs/Header';
import {MainWrapper} from "../../../shared/atoms/MainWrapper/styled";
import Notifier from "../../../shared/atoms/Notifier";
import NotifierProvider from "../../../../contexts/NotifierContext";

const Table = ({ data, currentMonth }) => {

    return (
        <NotifierProvider>
          <Header />
          <MainWrapper>
              hello
          </MainWrapper>
        <Notifier />
        </NotifierProvider>
    )
}

export default Table;