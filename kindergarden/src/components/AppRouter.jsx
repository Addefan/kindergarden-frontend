import { Route, Routes } from "react-router-dom";
import { routes } from "@/router/index.jsx";


const AppRouter = () => {
  return (
    <Routes>
      {Object.entries(routes).map(([name, route]) =>
        <Route key={name} path={route.path} element={route.component} exact={route.exact}></Route>)}
    </Routes>
  );
};

export default AppRouter;