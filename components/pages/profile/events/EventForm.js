import React from "react";
import {Formik} from "formik";
import * as Yup from "yup";
import {Button, Form} from "react-bootstrap";
import moment from "moment";
import {iso8601ToDatetimeLocal} from "../../../../utils/date";

const isDate = (date) => {
  return moment(date).isValid();
}

const validationSchema = Yup.object().shape({
  "title": Yup.string()
    .required("Это обязательное поле"),
  "description": Yup.string()
    .required("Это обязательное поле"),
  "started_at": Yup.string()
    .required("Это обязательное поле").test("datetime", "Неверный формат даты и времени", isDate),
  "ended_at": Yup.string()
    .required("Это обязательное поле").test("datetime", "Неверный формат даты и времени", isDate),
});

const initialValue = (event) => ({
  id: event?.id,
  title: event?.title || "",
  description: event?.description || "",
  started_at: event.started_at,
  ended_at: event.ended_at,
});

const fieldsMap = {
  "title": "Название",
  "description": "Описание",
  "started_at": "Дата и время начала",
  "ended_at": "Дата и время окончания",
};

const exception_fields_to_datetime = ["started_at", "ended_at"]

const EventForm = ({event, onSubmit, isLoading, className}) => {
  return (
    <Formik
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      initialValues={initialValue(event)}
    >
      {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit
        }) => (
        <Form onSubmit={handleSubmit} className={className}>
          {Object.keys(validationSchema.fields).map(field => (
            <>
              <Form.Label className="mb-1">
                {fieldsMap[field]}
              </Form.Label>
              <Form.Control
                type={exception_fields_to_datetime.includes(field) ? "datetime-local" : validationSchema.fields[field].type}
                name={field}
                onChange={handleChange}
                onBlur={handleBlur}
                value={exception_fields_to_datetime.includes(field) ? iso8601ToDatetimeLocal(values[field]) : values[field]}
                className={"mb-3 " + (touched[field] && errors[field] ? "is-invalid" : null)}
              />
            </>
          ))}
          <Button variant="primary" type="submit" disabled={isLoading}>
            Сохранить
          </Button>
        </Form>
      )}
    </Formik>
  );
};

export default EventForm;