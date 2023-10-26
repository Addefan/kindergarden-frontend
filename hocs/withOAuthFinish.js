import React, { useEffect, useState, useContext } from 'react';
import { useRouter } from "next/router";
import Loader from "components/shared/atoms/Loader";
import AuthContext from '../contexts/auth-context';

const withOAuthFinish = (Page) => (props) => {
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    
    if (typeof window !== "undefined") {
        const auth = useContext(AuthContext);
        useEffect(() => {
            console.log(router.query);
            if (!router.query.token) {
                setIsLoading(false);
                return;
            }
            auth.setToken(router.query.token);
            window.localStorage.setItem("accessToken", router.query.token);
            window.location.href = '/';
        }, [router.isReady]);
        return isLoading ? <Loader><div>Загрузка...</div></Loader> : <Page {...props} />;
    }

    return null;
};

export default withOAuthFinish;