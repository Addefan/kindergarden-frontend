import React from 'react';
import App from 'next/app';
import Head from 'next/head';
import { ThemeProvider } from 'styled-components';

import GlobalStyles from 'public/styles/globalStyles';
import 'bootstrap/dist/css/bootstrap.min.css';
import theme from 'public/styles/theme';

class MyApp extends App {
    render() {
        const { Component, pageProps, router: { query } = {} } = this.props;

        return (
            <>
                <Head>
                    <title>Детский Садик КФУ</title>
                </Head>
                <ThemeProvider theme={theme}>
                    <>
                        <GlobalStyles />
                        <Component {...pageProps} query={query} />
                    </>
                </ThemeProvider>
            </>
        );
    }
}

export default MyApp;