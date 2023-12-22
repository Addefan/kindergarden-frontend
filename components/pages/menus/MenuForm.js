import React from "react";
import * as Yup from "yup";
import { Button, Form } from "react-bootstrap";
import { FieldArray, Formik } from "formik";
import ButtonSpinner from "../../shared/atoms/Spinner/ButtonSpinner";

const validationSchema = Yup.object().shape({
  date: Yup.date().required("Это обязательное поле"),
  dishes: Yup.array(Yup.object({ name: Yup.string().required("Наименование блюда не должно быть пустым") })).required(
    "Это обязательное поле"
  ),
});

const MenuForm = ({ menu = {}, onSubmit, isLoading }) => {
  const initialValue = {
    id: menu?.id,
    date: menu?.date || "",
    dishes: menu?.dishes || [{ name: "" }],
  };

  return (
    <>
      <Formik validationSchema={validationSchema} onSubmit={onSubmit} initialValues={initialValue}>
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            <Form.Label className="mb-1">Дата</Form.Label>
            <div className="mb-3">
              <Form.Control
                type="date"
                name="date"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.date}
                className={`w-auto${touched.date && errors.date ? " is-invalid" : ""}`}
              />
              <Form.Control.Feedback type="invalid">{errors?.date}</Form.Control.Feedback>
            </div>
            <FieldArray name="dishes">
              {({ push, remove }) => (
                <>
                  <Form.Label className="mb-1">Блюда</Form.Label>
                  {values.dishes.map((_, index) => (
                    <div className="d-flex mb-3">
                      <div className="me-3">
                        <Form.Control
                          type="string"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values.dishes[index].name}
                          name={`dishes[${index}].name`}
                          placeholder="Название блюда"
                          className={`w-auto${
                            touched?.dishes?.[index]?.name && errors?.dishes?.[index]?.name ? " is-invalid" : ""
                          }`}
                        />
                        <Form.Control.Feedback type="invalid">{errors?.dishes?.[index]?.name}</Form.Control.Feedback>
                      </div>
                      {index > 0 && (
                        <Button
                          variant="danger"
                          className="align-self-start"
                          onClick={() => remove(index)}
                          disabled={isLoading}
                        >
                          Удалить блюдо
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    className="d-block mb-3"
                    variant="outline-primary"
                    onClick={() => push("")}
                    disabled={isLoading}
                  >
                    Добавить блюдо
                  </Button>
                </>
              )}
            </FieldArray>
            <Button variant="primary" type="submit" disabled={isLoading}>
              {isLoading && <ButtonSpinner isLoading={isLoading} />}
              Сохранить меню
            </Button>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default MenuForm;
