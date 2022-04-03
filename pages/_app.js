import React from 'react';
import App from 'next/app';
import Head from 'next/head';
import * as Sentry from '@sentry/browser';
import { ThemeProvider } from 'styled-components';

import GlobalStyles from 'public/styles/globalStyles';
import 'bootstrap/dist/css/bootstrap.min.css';
import theme from 'public/styles/theme';
import { customTheme } from 'public/styles/bootstrapTheme';
import { AuthContextProvider } from 'contexts/auth-context';
import BootstrapProvider from '@bootstrap-styled/provider';

Sentry.init({dsn: "https://8b462cca7d0f47c1ba5983c6a4e1b453@sentry.uenv.ru/16"});

class MyApp extends App {
    render() {
        const { Component, pageProps, router: { query } = {} } = this.props;

        return (
            <>
                <Head>
                    <title>Детский Садик КФУ</title>
                </Head>
              <BootstrapProvider theme={customTheme}>
                <ThemeProvider theme={theme}>
                  <AuthContextProvider>
                    <>
                        <GlobalStyles />
                        <Component {...pageProps} query={query} />
                    </>
                  </AuthContextProvider>
                </ThemeProvider>
              </BootstrapProvider>
            </>
        );
    }
}

export default MyApp;