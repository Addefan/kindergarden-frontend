import React from 'react';
import App from 'next/app';
import Head from 'next/head';
import { ThemeProvider } from 'styled-components';

import GlobalStyles from 'public/styles/globalStyles';
import 'bootstrap/dist/css/bootstrap.min.css';
import theme from 'public/styles/theme';
import { AuthContextProvider } from '../contexts/auth-context';

class MyApp extends App {
    render() {
        const { Component, pageProps, router: { query } = {} } = this.props;

        return (
            <>
                <Head>
                    <title>Детский Садик КФУ</title>
                </Head>
                <ThemeProvider theme={theme}>
                  <AuthContextProvider>
                    <>
                        <GlobalStyles />
                        <Component {...pageProps} query={query} />
                    </>
                  </AuthContextProvider>
                </ThemeProvider>
            </>
        );
    }
}

export default MyApp;