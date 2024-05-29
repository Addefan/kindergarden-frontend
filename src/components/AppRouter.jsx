import { Route, Routes } from "react-router-dom";
import * as routes from "@/router/index.jsx";

const AppRouter = () => {
  return (
    <Routes>
      {Object.entries(routes).map(([name, route]) => (
        <Route key={name} path={route.path} element={route.component}></Route>
      ))}
    </Routes>
  );
};

export default AppRouter;
