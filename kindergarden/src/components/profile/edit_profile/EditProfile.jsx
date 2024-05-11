import Notifier from "@/components/shared/notifier/Notifier.jsx";
import LogoutButton from "@/components/UI/buttons/LogoutButton/LogoutButton.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useEffect, useState } from "react";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getSpecialistApi } from "@/api/state/specialist.js";
import CreateEmployeeData from "@/components/profile/edit_profile/create_employee_data/CreateEmployeeData.jsx";

const EditProfile = () => {
  // const { specialist, isLoading, hasData } = useSpecialist();
  const [specialist, setSpecialist] = useState({});
  const [fetchSpecialist, isSpecialistLoading, isSpecialistError] = useLoaderAndErrors(getSpecialistApi);

  useEffect(() => {
    (async () => {
      const data = await fetchSpecialist();
      setSpecialist(data);
    })();
  }, []);
  return (
    <>
      <LogoutButton />
      {isSpecialistLoading && <Loader />}
      {!isSpecialistLoading && specialist && <CreateEmployeeData hasData={isSpecialistError == null} specialist={specialist} />}
      <Notifier />
    </>
  );
};

export default EditProfile;
