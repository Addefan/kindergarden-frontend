import React from "react";
import { NavigationCol } from "../styled";

const Card = ({ children }) => (
  <NavigationCol className="primary d-flex flex-column align-items-center justify-content-center">
    {children}
  </NavigationCol>
);

export default Card;
