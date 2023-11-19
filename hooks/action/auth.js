import { useState, useContext } from 'react';
import { Router } from 'routes';
import { PARENTS_KIDS, LOGIN, DASHBOARD, PROFILE, GROUPS } from 'config/routes';
import { EMPLOYEE, PARENT, SUPER_USER } from "roles/rolesMap";

import AuthContext from 'contexts/auth-context';
import useNotifier from '../notifier';
// import useAlert from '../alert';
import { apiUrl } from '../utils';

// export const useSignUp = ({ onSubmit }) => {
//   const [loading, setLoading] = useState(false);
//   const { setError } = useNotifier();
//
//   const signUp = async ({ name, lastName, email, password }) => {
//     setLoading(true);
//
//     fetch(
//       `${apiUrl}/auth/signup/`,
//       {
//         method: 'POST',
//         body: JSON.stringify({ first_name: name, last_name: lastName, email, password }),
//         headers: {
//           'Content-Type': 'application/json',
//           'accept': 'application/json',
//         },
//       }
//     ).then( async response => {
//       if(response.ok) {
//         onSubmit();
//       }
//       else {
//         const data = await response.json();
//         setError(data[Object.keys(data)[0]][0]);
//       }
//       setLoading(false);
//     })
//   };
//
//   // return { loading, signUp };
//      return { loading };
// }
//
// export const useSignUpExpert = ({ onSubmit }) => {
//   const [loading, setLoading] = useState(false);
//   const { setError } = useAlert();
//
//   const signUp = async ({ name, lastName, code, email, password }) => {
//     setLoading(true);
//
//     fetch(
//       `${apiUrl}/auth/signup/`,
//       {
//         method: 'POST',
//         body: JSON.stringify({ first_name: name, last_name: lastName, code, email, password }),
//         headers: {
//           'Content-Type': 'application/json',
//           'accept': 'application/json',
//         },
//       }
//     ).then( async response => {
//       if(response.ok) {
//         onSubmit();
//       }
//       else {
//         const data = await response.json();
//         setError(data[Object.keys(data)[0]][0]);
//       }
//       setLoading(false);
//     })
//   };
//
//   // return { loading, signUp };
//   return { loading };
// }

export const useSignIn = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { setError } = useNotifier();
  const { login } = useContext(AuthContext);
  const signIn = async ({ email, password }) => {
    setIsLoading(true);
    fetch(
      `${apiUrl}/auth/login/`,
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
      }
    ).then( async response => {
      if(response.ok) {
        const data = await response.json();
        const { token, user_id, role } = data;
        login(token);
        window.localStorage.setItem('user_id', user_id);
        window.localStorage.setItem('accessToken', token);
        window.localStorage.setItem('role', role);
        const redirectPage = new URLSearchParams(window.location.search).get("next");
        if (redirectPage) {
          Router.push(redirectPage);
        } else {
        switch(role) {
          case PARENT: {
            Router.push(PARENTS_KIDS.pattern) ;
            break;
          }
          case SUPER_USER : {
            Router.push(DASHBOARD.pattern);
            break;
          }
          case EMPLOYEE : {
            Router.push(GROUPS.pattern);
            break;
          }
          default: {
            Router.push(PROFILE.pattern);
            }
          }
        }
      }
      else if(response.status === 401) {
        const details = await response.json();
        setError(details.detail)
      }
      else {
        setError('Что-то пошло не так, попробуйте снова')
      }
      setIsLoading(false);
    })
  };

  return { isLoading, signIn };
}

export const useLogOut = () => {
  const { logout: removeToken, token } = useContext(AuthContext);

  const logout = async ({ onSubmit }) => {
    fetch(
      `${apiUrl}/auth/logout/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${token}`,
        },
      }
    ).then( async () => {
      window.localStorage.removeItem('accessToken');
      removeToken();
      onSubmit();
    })
  };

  return { logout };
}



export const useCheckConfirmCode = () => {

  const check = async ( confirm_code ) => {
    fetch(
      `${apiUrl}/auth/confirm/`,
      {
        method: 'POST',
        body: JSON.stringify({ confirm_code }),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',

        },
      }
    ).then( async (response) => {
      if(response.status === 200) {
        Router.push({
          pathname: LOGIN.pattern,
          query: { confirm: true }
        });
      }
      else Router.push(LOGIN.pattern);
    })
  };

  return { check };
}