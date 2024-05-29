import ChildProfile from "@/components/child_profile/ChildProfile.jsx";
import NotifierProvider from "@/contexts/NotifierContext.jsx";
import Notifier from "@/components/shared/notifier/Notifier.jsx";

const ChildProfilePage = () => {
  return (
    <NotifierProvider>
      <Notifier />
      <div className="container">
        <ChildProfile />
      </div>
    </NotifierProvider>
  );
};

export default ChildProfilePage;
