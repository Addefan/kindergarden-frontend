import { useContext, useState } from "react";
import { Formik } from "formik";
import { Form } from "react-bootstrap";
import { StyledButton } from "@/components/edit_homework/task_form/styled.js";
import * as Yup from "yup";
import Loader from "@/components/UI/loader/Loader.jsx";
import { NotifierContext } from "@/contexts/NotifierContext.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { updateChildApi } from "@/api/action/child.js";

const validationSchema = Yup.object().shape({
  first_name: Yup.string().required("Это обязательное поле"),
  last_name: Yup.string().required("Это обязательное поле"),
  address_official: Yup.string().required("Это обязательное поле"),
  birthdate: Yup.string().required("Это обязательное поле"),
});

const initialValue = (child) => ({
  first_name: child.first_name,
  last_name: child.last_name,
  patronymic: child.patronymic,
  birthdate: child.birthdate,
  address_official: child.address_official,
  address_real: child.address_real,
});

const fieldsMap = {
  first_name: "Имя",
  birthdate: "День рождения",
  last_name: "Фамилия",
  patronymic: "Отчество",
  address_official: "Адрес места регистрации",
  address_real: "Адрес фактического места пребывания",
};

const uselessFields = ["first_name", "last_name", "patronymic", "address_official", "address_real"];

const ChildForm = ({ child }) => {
  const [updateChild] = useLoaderAndErrors(updateChildApi);
  const { setSuccessUpdated } = useContext(NotifierContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    await updateChild({ id: child.id, values }).then(
      setTimeout(async () => {
        setIsSubmitting(false);
        setSuccessUpdated("Данные успешно изменены.");
      }, 500)
    );
  };

  return (
    <Formik validationSchema={validationSchema} onSubmit={onSubmit} initialValues={initialValue(child)}>
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          {isSubmitting && <Loader />}
          {Object.keys(child).map(
            (item) =>
              uselessFields.includes(item) && (
                <Form.Group key={item} className="mb-3">
                  <Form.Label>{fieldsMap[item]}</Form.Label>
                  <Form.Control
                    type="text"
                    name={item}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values[item]}
                    className={touched[item] && errors[item] ? "error" : null}
                  />
                  {touched[item] && errors[item] ? <div className="error-message">{errors[item]}</div> : null}
                </Form.Group>
              )
          )}
          <Form.Group className="mb-3">
            <Form.Label>Дата рождения</Form.Label>
            <Form.Control
              type="date"
              name="birthdate"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.birthdate}
              className={touched.birthdate && errors.birthdate ? "error" : null}
            />
            {touched.birthdate && errors.birthdate ? <div className="error-message">{errors.birthdate}</div> : null}
          </Form.Group>
          <StyledButton variant="primary" type="submit">
            Сохранить
          </StyledButton>
        </Form>
      )}
    </Formik>
  );
};

export default ChildForm;
