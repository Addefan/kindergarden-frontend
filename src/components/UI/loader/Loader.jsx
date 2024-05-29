import { customSpinnerStyles, Title, Wrapper } from "@/components/UI/loader/styled";
import Spinner from "@/components/UI/spinner/Spinner.jsx";

const Loader = ({ children }) => (
  <Wrapper>
    <Title>{children}</Title>
    <Spinner customStyles={customSpinnerStyles} />
  </Wrapper>
);

export default Loader;
