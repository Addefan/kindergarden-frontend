import { NavigationCol } from "@/components/main/styled.js";

const Card = ({ children }) => (
  <NavigationCol className="primary d-flex flex-column align-items-center justify-content-center">
    {children}
  </NavigationCol>
);

export default Card;
