import React, { useEffect, useState, useContext } from 'react';
import { useRouter } from "next/router";
import Loader from "components/shared/atoms/Loader";
import AuthContext from '../contexts/auth-context';
import {useProfile} from "../hooks/state/profile";

const withOAuthFinish = (Page) => (props) => {
    const [isQueryLoading, setIsQueryLoading] = useState(true);
    const [isTokenHandled, setIsTokenHandled] = useState(false);
    const [isProfileHandled, setIsProfileHandled] = useState(true);
    const router = useRouter();
    const auth = useContext(AuthContext);
    const {profile, isLoading: isProfileLoading, isError: isProfileError} = useProfile();

    if (typeof window !== "undefined") {
        useEffect(() => {
            if (router.isReady) {
                if (router.query.token) {
                    auth.setToken(router.query.token);
                    window.localStorage.setItem("accessToken", router.query.token);
                    setIsTokenHandled(true);
                    setIsProfileHandled(false);
                }
                setIsQueryLoading(false);
            }
        }, [router.isReady]);

        useEffect(() => {
            if (isTokenHandled && !isProfileLoading) {
            if (isTokenHandled && !isProfileLoading && !isProfileError) {
                if (Object.keys(profile).length !== 0) {
                    const {id, role} = profile;
                    window.localStorage.setItem("user_id", id);
                    window.localStorage.setItem("role", role);
                }
                setIsProfileHandled(true);
                    setIsProfileHandled(true);
                }
            }
        }, [isTokenHandled, isProfileLoading])

        return (isQueryLoading || !isProfileHandled) ? <Loader><div>Загрузка...</div></Loader> : <Page {...props} />;
    }

    return null;
};

export default withOAuthFinish;