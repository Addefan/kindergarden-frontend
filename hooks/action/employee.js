import {useContext, useState} from "react";
import AuthContext from "contexts/auth-context";

import useNotifier from "../notifier";
import { apiUrl } from "../utils";
import {fi} from "date-fns/locale";

export const useCreateEmployeeData = ({ onSubmit, isEdit }) => {
  const urlEmployee = `${apiUrl}/profile/specialist/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);
  const { setError } = useNotifier();

  const createEmployeeData = async (employeeData) => {
    setLoading(true);

    fetch(
      urlEmployee,
      {
        method: isEdit ? 'PATCH' : 'POST',
        body: JSON.stringify({...employeeData, governmentachievements_set: [], results_set: []}),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(response.ok) {
        onSubmit()
      }
      else {
        const data = await response.json();
        // console.log(setError)
        // console.log(data)
        setError(data);
        // console.log(data)
      }
      setLoading(false);
    })
  };

  return [createEmployeeData, loading];
}

export const useManipulationCertification = (specialistId) => {
  const urlCertification = `${apiUrl}/pedagogical_certifications/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);
  const { setError } = useNotifier();
  const addEditCertificationAPI = async (certificationData, values, setValues, edit=false) => {
    setLoading(true);
    fetch(
        !edit ? urlCertification : urlCertification + `${certificationData.id}/` ,
        {
          method: !edit ? 'POST' : 'PUT',
          body: JSON.stringify({...certificationData, specialist: specialistId}),
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          },
        }
    ).then( async response => {
      if(response.ok) {
        const data = await response.json();
        const certificationValues = values.pedagogical_certifications.filter(value => value.id !== certificationData.id)
        setValues({...values, pedagogical_certifications: [...certificationValues, {...data, isEditing: false}]})
      }
      else {
        const data = await response.json();
        setError(data);
      }
      setLoading(false);
    })
  };
  const deleteCertificationAPI = async (certificationData, values, setValues) => {
    setLoading(true);
    fetch(
        urlCertification + `${certificationData.id}/` ,
        {
          method: 'DELETE',
          body: JSON.stringify({...certificationData}),
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          },
        }
    ).then( async response => {
      if(response.ok) {
        // const data = await response.json();
        const certificationValues = values.pedagogical_certifications.filter(value => value.id !== certificationData.id)
        setValues({...values, pedagogical_certifications: [...certificationValues]})
      }
      else {
        const data = await response.json();
        setError(data);
      }
      setLoading(false);
    })
  }
  return [addEditCertificationAPI, deleteCertificationAPI];
}




// export const useUpdateEmployee = ({ onSubmit }) => {
//   const urlEmployee = `${apiUrl}/profile/specialist/`;
//   const [loading, setLoading] = useState(false);
//   const { getToken } = useContext(AuthContext);
//
//   const updateEmployee = async (employeeData) => {
//     setLoading(true);
//
//     fetch(
//       urlEmployee,
//       {
//         method: 'PATCH',
//         body: JSON.stringify(employeeData),
//         headers: {
//           'Content-Type': 'application/json',
//           'accept': 'application/json',
//           'Authorization': `Token ${getToken()}`,
//         },
//       }
//     ).then( async response => {
//       if(!response.ok) {
//         const data = await response.json();
//         console.log(data)
//       }
//       else onSubmit()
//       setLoading(false);
//     })
//   };
//
//   return [updateEmployee, loading];
// }