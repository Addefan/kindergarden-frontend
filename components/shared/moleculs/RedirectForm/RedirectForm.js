import React from "react";
import {apiHostTestingSystem} from "../../../../hooks/utils";
import {RedirectButton} from "./styled";

export function RedirectForm({children, redirectURL}) {
    const accessToken = typeof window !== 'undefined' ? window.localStorage.getItem('accessToken') : '';

    return (
    <form style={{height: "100%"}} action={redirectURL}>
        <input type="hidden" name="token" value={accessToken} />
        {children}
    </form>
    )
}
