import * as Yup from "yup";
import { Formik } from "formik";
import { Form } from "react-bootstrap";

import { useLoaderAndErrors } from "@/hooks/api.js";
import { createFeedbackApi } from "@/api/action/feedback.js";

const validationSchema = Yup.object().shape({
  text: Yup.string().required("Это обязательное поле"),
});

const initialValue = (id) => ({
  is_internal: false,
  child: id,
  text: "",
});

const FeedbackForm = ({ childId }) => {
  // const [createFeedback] = useCreateFeedback();
  const [createFeedback, isFeedbackCreating] = useLoaderAndErrors(createFeedbackApi);

  return (
    <>
      <b style={{ marginTop: "1rem", display: "block" }} className="mt-8">
        Оставить комментарий
      </b>
      <Formik validationSchema={validationSchema} onSubmit={createFeedback} initialValues={initialValue(childId)}>
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Описание</Form.Label>
              <Form.Control
                as="textarea"
                name="text"
                placeholder="Напишите комментарий"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.text}
                className={touched.description && errors.text ? "error" : null}
              />
              {touched.text && errors.text ? <div className="error-message">{errors.text}</div> : null}
            </Form.Group>
            <div className="form-check mb-2 mt-2">
              <Form.Group style={{ display: "flex" }} className="mb-3">
                <Form.Check
                  type="checkbox"
                  name="is_internal"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.is_internal}
                />
                <Form.Label>
                  Внутренний комментарий (отметьте, если хотите, чтобы комментарий был доступен только сотрудникам
                  детского сада)
                </Form.Label>
              </Form.Group>
            </div>

            {/* eslint-disable-next-line react/button-has-type */}
            <button className="btn btn-primary">Отправить</button>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default FeedbackForm;
