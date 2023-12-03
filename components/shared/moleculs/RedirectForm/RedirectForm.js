import React from "react";

export function RedirectForm({Button, redirectURL}) {
    const accessToken = typeof window !== 'undefined' ? window.localStorage.getItem('accessToken') : '';

    return (
    <form style={{height: "100%"}} action={redirectURL}>
        <input type="hidden" name="token" value={accessToken} />
        {Button}
    </form>
    )
}
