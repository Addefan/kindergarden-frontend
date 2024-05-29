import { Formik } from "formik";
import { Form } from "react-bootstrap";
import plural from "plural-ru";
import * as Yup from "yup";
import { createMarkApi } from "@/api/action/homework.js";
import { useLoaderAndErrors } from "@/hooks/api.js";

const validationSchema = Yup.object().shape({
  commentary: Yup.string(),
  mark: Yup.number().required("Это обязательное поле"),
});

const initialValue = {
  mark: 1,
  commentary: "",
};

const CreateMarkTask = () => {
  const { title, description, id } = task;
  const [createMark, , createMarkErrors] = useLoaderAndErrors(createMarkApi);
  const currentMark = task?.grouptaskmark_set.find(({ child }) => child === +childId);

  return (
    <div className="container">
      <h3>Название задания</h3>
      <p>{title}</p>
      <p>{description}</p>
      {!currentMark && (
        <>
          <h3>Напишите, как ребенок справился с заданием</h3>
          <Formik
            validationSchema={validationSchema}
            onSubmit={async (markData) => {
              await createMark({ childId, taskId: id, markData });
              if (!createMarkErrors) {
                setRefetchTask(true);
              }
            }}
            initialValues={initialValue}
          >
            {({ values, errors, touched, handleChange, handleBlur, setFieldValue, handleSubmit }) => (
              <Form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <div className="form-label">Оценка</div>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <>
                      <label htmlFor={`mark_${i}`} className="form-check-label">
                        <input
                          id={`mark_${i}`}
                          onChange={() => setFieldValue("mark", i)}
                          type="radio"
                          className="form-check-input"
                          name="mark"
                          value="1"
                        />
                        {` ${plural(i, "%d балл", "%d балла", "%d баллов")}`}
                      </label>
                      <br />
                    </>
                  ))}
                </div>
                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    name="commentary"
                    placeholder="Напишите комментарий"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.commentary}
                    className={touched.commentary && errors.commentary ? "error" : null}
                    style={{ height: "20rem" }}
                  />
                  {touched.commentary && errors.commentary ? (
                    <div className="error-message">{errors.commentary}</div>
                  ) : null}
                </Form.Group>
                <button type="submit" className="btn btn-primary btn-lg">
                  Сохранить
                </button>
              </Form>
            )}
          </Formik>
        </>
      )}
      {currentMark && (
        <>
          <div>
            <b>Оценка</b>: {currentMark.mark}
          </div>
          <b>Комментарий</b>: {currentMark.commentary}
        </>
      )}
    </div>
  );
};

export default CreateMarkTask;
