import "./App.css";
import AppRouter from "@/components/AppRouter.jsx";
import Header from "@/components/shared/header/Header.jsx";
import { useLocation } from "react-router-dom";
import { LOGIN } from "@/router/index.jsx";

function App() {
  const location = useLocation();

  return (
    <>
      { location.pathname !== LOGIN.path && <Header /> }
      <AppRouter />
    </>
  );
}

export default App;
