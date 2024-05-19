import { Link } from "react-router-dom";
import { MAIN } from "@/router/index.jsx";
import { Button } from "react-bootstrap";
import { FormWrapper } from "@/components/login/styled.js";

const ErrorPage = ({ statusCode }) => {
  return statusCode === 404 ?
    <FormWrapper>
      <div className="d-flex align-items-center justify-content-center vh-100">
        <div className="text-center">
          <h1 className="display-1 fw-bold">404</h1>
          <p className="fs-3">Страница не существует</p>
          <Link to={MAIN.path}>
            <Button variant="primary" type="button">
              На главную
            </Button>
          </Link>
        </div>
      </div>
    </FormWrapper> :
    <div>
      Error {statusCode}
    </div>;
};

export default ErrorPage;