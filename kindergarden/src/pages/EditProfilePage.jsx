import EditProfile from "@/components/profile/edit_profile/EditProfile.jsx";
import NotifierProvider from "@/contexts/NotifierContext.jsx";
import { MainContent } from "@/components/shared/main_content/styled.js";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";

const EditProfilePage = () => {

  return (
    <>
      <NotifierProvider>
        <MainWrapper>
          <MainContent>
            <EditProfile/>
          </MainContent>
        </MainWrapper>
      </NotifierProvider>
    </>
  );
};

export default EditProfilePage;
