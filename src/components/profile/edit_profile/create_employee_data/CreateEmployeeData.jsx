import * as Yup from "yup";
import { Formik } from "formik";
import { Button, Col, Form, Row } from "react-bootstrap";

import { FormWrapper } from "@/components/profile/edit_profile/create_employee_data/styled";
import { customSpinnerStyles } from "@/components/UI/loader/styled";
import Spinner from "@/components/UI/spinner/Spinner";
import { PROFILE } from "@/router";
import { useNavigate } from "react-router-dom";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { createSpecialistApi } from "@/api/action/specialist.js";
import { addEditCertificationApi, deleteCertificationApi } from "@/api/action/sertification.js";

const validationSchema = Yup.object().shape({
  university_organization: Yup.string().required("Это обязательное поле"),
  university_year: Yup.number().required("Это обязательное поле"),
  university_degree: Yup.string().required("Это обязательное поле"),
  date_of_birth: Yup.string().required("Это обязательное поле"),
  position: Yup.string().required("Это обязательное поле"),
});

// TODO разбить компонент
const CreateEmployeeData = ({ specialist, hasData }) => {
  const navigate = useNavigate();

  const [createSpecialist] = useLoaderAndErrors(createSpecialistApi);
  const [addEditCert, addEditCertLoading] = useLoaderAndErrors(addEditCertificationApi);
  const [deleteCert, deleteCertLoading] = useLoaderAndErrors(deleteCertificationApi);

  const onSubmit = async (values) => {
    await createSpecialist({ hasData: hasData, data: values }).then(
      setTimeout(async () => {
        navigate(PROFILE.path);
      }, 500)
    );
  };

  const initialValues = !specialist
    ? {
        university_organization: "",
        university_year: undefined,
        university_degree: "",
        date_of_birth: "",
        employee_category: "",
        position: "",
        pedagogical_certifications: [{ category: "", year: "" }],
      }
    : {
        university_organization: specialist.university_organization,
        university_year: specialist.university_year,
        university_degree: specialist.university_degree,
        date_of_birth: specialist.date_of_birth,
        employee_category: specialist.employee_category,
        position: specialist.position,
        university_speciality: specialist.university_speciality,
        university_qualification: specialist.university_qualification,
        additional_organization: specialist.additional_organization,
        additional_year: specialist.additional_year,
        additional_speciality: specialist.additional_speciality,
        additional_qualification: specialist.additional_qualification,
        retraining_organization: specialist.retraining_organization,
        additional_degree: specialist.additional_degree,
        start_of_training: specialist.start_of_training,
        completion_of_training: specialist.completion_of_training,
        retraining_year: specialist.retraining_year,
        retraining_program: specialist.retraining_program,
        retraining_hours: specialist.retraining_hours,
        category_category: specialist.category_category,
        category_year: specialist.category_year,
        category_proof: specialist.category_proof,
        overall_exp_date_from: specialist.overall_exp_date_from,
        overall_exp_years_count: specialist.overall_exp_years_count,
        profile_exp_date_from: specialist.profile_exp_date_from,
        profile_exp_years_count: specialist.profile_exp_years_count,
        current_position_exp_date_from: specialist.current_position_exp_date_from,
        current_position_exp_years_count: specialist.current_position_exp_years_count,
        kpfu_exp_date_from: specialist.kpfu_exp_date_from,
        kpfu_exp_years_count: specialist.kpfu_exp_years_count,
        science_exp_date_from: specialist.science_exp_date_from,
        science_exp_years_count: specialist.science_exp_years_count,
        current_organization_exp_years_count: specialist.current_organization_exp_years_count,
        pedagogical_certifications: specialist.pedagogical_certifications,
      };
  const createCertification = (values, setValues) => {
    const newCertification = {
      id: Date.now(),
      year: null,
      category: null,
      specialist: specialist.id,
      isCreated: true,
      isEditing: true,
    }; // Измените значения по умолчанию, если нужно
    const newValues = { ...values };
    newValues.pedagogical_certifications.push(newCertification);
    setValues(newValues);
  };
  const changeEditing = (certification, values, setValues) => {
    const certificationValues = values.pedagogical_certifications.map((obj) =>
      obj.id === certification.id ? { ...obj, isEditing: !certification.isEditing } : obj
    );
    setValues({ ...values, pedagogical_certifications: [...certificationValues] });
  };

  const deleteCertification = async (certification, values, setValues) => {
    if (certification.isCreated) {
      const certificationValues = values.pedagogical_certifications.filter((obj) => obj.id !== certification.id);
      setValues({ ...values, pedagogical_certifications: [...certificationValues] });
    } else {
      const data = await deleteCert({
        certificationData: certification,
        values: values,
        setValues: setValues,
        specialistId: specialist.id,
      });
    }
  };

  const checkFormSubmit = (values) => {
    if (values?.pedagogical_certifications) {
      return values.pedagogical_certifications.some((certification) => certification.isEditing === true);
    }
    return false;
  };

  return (
    <FormWrapper className="roles">
      <Formik
        validationSchema={validationSchema}
        onSubmit={(values) => {
          onSubmit(values);
        }}
        initialValues={initialValues}
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit, setValues }) => (
          <Form onSubmit={handleSubmit}>
            <h3>Введите свои данные</h3>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Должность</Form.Label>
              <Form.Control
                type="text"
                name="position"
                defaultValue={initialValues.position}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.position}
                placeholder="Введите должность"
                autoComplete="new-password"
                className={touched.position && errors.position ? "error" : null}
              />
              {touched.position && errors.position ? <div className="error-message">{errors.position}</div> : null}
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Дата рождения</Form.Label>
              <Form.Control
                type="date"
                name="date_of_birth"
                defaultValue={initialValues.date_of_birth}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.date_of_birth}
                placeholder="Введите дату рождения"
                autoComplete="new-password"
                className={touched.date_of_birth && errors.date_of_birth ? "error" : null}
              />
              {touched.date_of_birth && errors.date_of_birth ? (
                <div className="error-message">{errors.date_of_birth}</div>
              ) : null}
            </Form.Group>

            <b> Образование </b>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Наименование образовательной организации</Form.Label>
              <Form.Control
                type="text"
                name="university_organization"
                defaultValue={initialValues.university_organization}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.university_organization}
                placeholder="Введите организацию"
                autoComplete="new-password"
                className={touched.university_organization && errors.university_organization ? "error" : null}
              />
              {touched.university_organization && errors.university_organization ? (
                <div className="error-message">{errors.university_organization}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Год получения образования</Form.Label>
              <Form.Control
                type="number"
                name="university_year"
                defaultValue={initialValues.university_year}
                placeholder="Введите год"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.university_year}
                autoComplete="new-password"
                className={touched.university_year && errors.university_year ? "error" : null}
              />
              {touched.university_year && errors.university_year ? (
                <div className="error-message">{errors.university_year}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Специальность/Направление подготовки</Form.Label>
              <Form.Control
                type="text"
                name="university_speciality"
                placeholder="Введите специальность/направление подготовки"
                defaultValue={initialValues.university_speciality}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.university_speciality}
                autoComplete="new-password"
                className={touched.university_speciality && errors.university_speciality ? "error" : null}
              />
              {touched.university_speciality && errors.university_speciality ? (
                <div className="error-message">{errors.university_speciality}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Квалификация/Профиль подготовки</Form.Label>
              <Form.Control
                type="text"
                name="university_qualification"
                defaultValue={initialValues.university_qualification}
                placeholder="Введите квалификацию/профиль подготовки"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.university_qualification}
                autoComplete="new-password"
                className={touched.university_qualification && errors.university_qualification ? "error" : null}
              />
              {touched.university_qualification && errors.university_qualification ? (
                <div className="error-message">{errors.university_qualification}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Уровень образования</Form.Label>
              <Form.Select
                name="university_degree"
                defaultValue={initialValues.university_degree}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.university_degree}
                autoComplete="new-password"
                className={touched.university_degree && errors.university_degree ? "error" : null}
              >
                <option>Выберите уровень образования</option>
                <option value="Среднее-специальное">Среднее-специальное</option>
                <option value="Специалитет">Специалитет</option>
                <option value="Бакалавриат">Бакалавриат</option>
                <option value="Магистратура">Магистратура</option>
              </Form.Select>
              {touched.university_degree && errors.university_degree ? (
                <div className="error-message">{errors.university_degree}</div>
              ) : null}
            </Form.Group>

            <b> Второе образование (при наличии) </b>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Наименование образовательной организации</Form.Label>
              <Form.Control
                type="text"
                name="additional_organization"
                defaultValue={initialValues.additional_organization}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.additional_organization}
                placeholder="Введите организацию"
                autoComplete="new-password"
                className={touched.additional_organization && errors.additional_organization ? "error" : null}
              />
              {touched.additional_organization && errors.additional_organization ? (
                <div className="error-message">{errors.additional_organization}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Год получения образования</Form.Label>
              <Form.Control
                type="number"
                name="additional_year"
                defaultValue={initialValues.additional_year}
                placeholder="Введите год"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.additional_year}
                autoComplete="new-password"
                className={touched.additional_year && errors.additional_year ? "error" : null}
              />
              {touched.additional_year && errors.additional_year ? (
                <div className="error-message">{errors.additional_year}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Специальность/Направление подготовки</Form.Label>
              <Form.Control
                type="text"
                name="additional_speciality"
                defaultValue={initialValues.additional_speciality}
                placeholder="Введите специальность/направление подготовки"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.additional_speciality}
                autoComplete="new-password"
                className={touched.additional_speciality && errors.additional_speciality ? "error" : null}
              />
              {touched.additional_speciality && errors.additional_speciality ? (
                <div className="error-message">{errors.additional_speciality}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Квалификация/Профиль подготовки</Form.Label>
              <Form.Control
                type="text"
                name="additional_qualification"
                defaultValue={initialValues.additional_qualification}
                placeholder="Введите квалификацию/профиль подготовки"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.additional_qualification}
                autoComplete="new-password"
                className={touched.additional_qualification && errors.additional_qualification ? "error" : null}
              />
              {touched.additional_qualification && errors.additional_qualification ? (
                <div className="error-message">{errors.additional_qualification}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Уровень образования</Form.Label>
              <Form.Select
                name="additional_degree"
                defaultValue={initialValues.additional_degree}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.additional_degree}
                autoComplete="new-password"
                className={touched.additional_degree && errors.additional_degree ? "error" : null}
              >
                <option>Выберите уровень образования</option>
                <option value="Среднее-специальное">Среднее-специальное</option>
                <option value="Специалитет">Специалитет</option>
                <option value="Бакалавриат">Бакалавриат</option>
                <option value="Магистратура">Магистратура</option>
              </Form.Select>
              {touched.additional_degree && errors.additional_degree ? (
                <div className="error-message">{errors.additional_degree}</div>
              ) : null}
            </Form.Group>

            <b> Профессиональная переподготовка </b>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Начало обучения</Form.Label>
              <Form.Control
                type="date"
                name="start_of_training"
                defaultValue={initialValues.start_of_training}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.start_of_training}
                autoComplete="new-password"
                className={touched.start_of_training && errors.start_of_training ? "error" : null}
              />
              {touched.start_of_training && errors.start_of_training ? (
                <div className="error-message">{errors.start_of_training}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Окончание обучения</Form.Label>
              <Form.Control
                type="date"
                name="completion_of_training"
                defaultValue={initialValues.completion_of_training}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.completion_of_training}
                autoComplete="new-password"
                className={touched.completion_of_training && errors.completion_of_training ? "error" : null}
              />
              {touched.completion_of_training && errors.completion_of_training ? (
                <div className="error-message">{errors.completion_of_training}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Наименование образовательной организации</Form.Label>
              <Form.Control
                type="text"
                name="retraining_organization"
                defaultValue={initialValues.retraining_organization}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.retraining_organization}
                placeholder="Введите организацию"
                autoComplete="new-password"
                className={touched.retraining_organization && errors.retraining_organization ? "error" : null}
              />
              {touched.retraining_organization && errors.retraining_organization ? (
                <div className="error-message">{errors.retraining_organization}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Год получения образования</Form.Label>
              <Form.Control
                type="number"
                name="retraining_year"
                defaultValue={initialValues.retraining_year}
                placeholder="Введите год"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.retraining_year}
                autoComplete="new-password"
                className={touched.retraining_year && errors.retraining_year ? "error" : null}
              />
              {touched.retraining_year && errors.retraining_year ? (
                <div className="error-message">{errors.retraining_year}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Программа переподготовки</Form.Label>
              <Form.Control
                type="text"
                name="retraining_program"
                defaultValue={initialValues.retraining_program}
                placeholder="Введите программу переподготовки"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.retraining_program}
                autoComplete="new-password"
                className={touched.retraining_program && errors.retraining_program ? "error" : null}
              />
              {touched.retraining_program && errors.retraining_program ? (
                <div className="error-message">{errors.retraining_program}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Количество часов</Form.Label>
              <Form.Control
                type="number"
                name="retraining_hours"
                defaultValue={initialValues.retraining_hours}
                placeholder="Введите количество часов"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.retraining_hours}
                autoComplete="new-password"
                className={touched.retraining_hours && errors.retraining_hours ? "error" : null}
              />
              {touched.retraining_hours && errors.retraining_hours ? (
                <div className="error-message">{errors.retraining_hours}</div>
              ) : null}
            </Form.Group>

            <b>Квалификационная категория</b>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Категория</Form.Label>
              <Form.Select
                name="category_category"
                defaultValue={initialValues.category_category}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.category_category}
                autoComplete="new-password"
                className={touched.category_category && errors.category_category ? "error" : null}
              >
                <option>Выберите категорию</option>
                <option value="Без категории">Без категории</option>
                <option value="Первая категория">Первая категория</option>
                <option value="Высшая категория">Высшая категория</option>
              </Form.Select>
              {touched.category_category && errors.category_category ? (
                <div className="error-message">{errors.category_category}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Год присвоения</Form.Label>
              <Form.Control
                type="number"
                name="category_year"
                defaultValue={initialValues.category_year}
                placeholder="Введите год присвоения"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.category_year}
                autoComplete="new-password"
                className={touched.category_year && errors.category_year ? "error" : null}
              />
              {touched.category_year && errors.category_year ? (
                <div className="error-message">{errors.category_year}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Подтверждающий документ</Form.Label>
              <Form.Control
                type="text"
                name="category_proof"
                defaultValue={initialValues.category_proof}
                placeholder="Введите название документа"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.category_proof}
                autoComplete="new-password"
                className={touched.category_proof && errors.category_proof ? "error" : null}
              />
              {touched.category_proof && errors.category_proof ? (
                <div className="error-message">{errors.category_proof}</div>
              ) : null}
            </Form.Group>

            <b>Общий стаж</b>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Дата начала</Form.Label>
              <Form.Control
                type="date"
                name="overall_exp_date_from"
                defaultValue={initialValues.overall_exp_date_from}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.overall_exp_date_from}
                autoComplete="new-password"
                className={touched.overall_exp_date_from && errors.overall_exp_date_from ? "error" : null}
              />
              {touched.overall_exp_date_from && errors.overall_exp_date_from ? (
                <div className="error-message">{errors.overall_exp_date_from}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Количество лет</Form.Label>
              <Form.Control
                type="number"
                name="overall_exp_years_count"
                defaultValue={initialValues.overall_exp_years_count}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.overall_exp_years_count}
                autoComplete="new-password"
                className={touched.overall_exp_years_count && errors.overall_exp_years_count ? "error" : null}
                readOnly
                disabled
              />
              {touched.overall_exp_years_count && errors.overall_exp_years_count ? (
                <div className="error-message">{errors.overall_exp_years_count}</div>
              ) : null}
            </Form.Group>

            <b>Профильный педагогический стаж</b>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Дата начала</Form.Label>
              <Form.Control
                type="date"
                name="profile_exp_date_from"
                defaultValue={initialValues.profile_exp_date_from}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.profile_exp_date_from}
                autoComplete="new-password"
                className={touched.profile_exp_date_from && errors.profile_exp_date_from ? "error" : null}
              />
              {touched.profile_exp_date_from && errors.profile_exp_date_from ? (
                <div className="error-message">{errors.profile_exp_date_from}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Количество лет</Form.Label>
              <Form.Control
                type="number"
                name="profile_exp_years_count"
                defaultValue={initialValues.profile_exp_years_count}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.profile_exp_years_count}
                autoComplete="new-password"
                className={touched.profile_exp_years_count && errors.profile_exp_years_count ? "error" : null}
                readOnly
                disabled
              />
              {touched.profile_exp_years_count && errors.profile_exp_years_count ? (
                <div className="error-message">{errors.profile_exp_years_count}</div>
              ) : null}
            </Form.Group>

            <b>Стаж в данной должности</b>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Дата начала</Form.Label>
              <Form.Control
                type="date"
                name="current_position_exp_date_from"
                defaultValue={initialValues.current_position_exp_date_from}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.current_position_exp_date_from}
                autoComplete="new-password"
                className={
                  touched.current_position_exp_date_from && errors.current_position_exp_date_from ? "error" : null
                }
              />
              {touched.current_position_exp_date_from && errors.current_position_exp_date_from ? (
                <div className="error-message">{errors.current_position_exp_date_from}</div>
              ) : null}
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Количество лет</Form.Label>
              <Form.Control
                type="number"
                name="current_position_exp_years_count"
                defaultValue={initialValues.current_position_exp_years_count}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.current_position_exp_years_count}
                autoComplete="new-password"
                className={
                  touched.current_position_exp_years_count && errors.current_position_exp_years_count ? "error" : null
                }
                readOnly
                disabled
              />
              {touched.current_position_exp_years_count && errors.current_position_exp_years_count ? (
                <div className="error-message">{errors.current_position_exp_years_count}</div>
              ) : null}
            </Form.Group>

            <b>Непрерывный стаж в КФУ</b>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Дата начала</Form.Label>
              <Form.Control
                type="date"
                name="kpfu_exp_date_from"
                defaultValue={initialValues.kpfu_exp_date_from}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.kpfu_exp_date_from}
                autoComplete="new-password"
                className={touched.kpfu_exp_date_from && errors.kpfu_exp_date_from ? "error" : null}
              />
              {touched.kpfu_exp_date_from && errors.kpfu_exp_date_from ? (
                <div className="error-message">{errors.kpfu_exp_date_from}</div>
              ) : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Количество лет</Form.Label>
              <Form.Control
                type="number"
                name="kpfu_exp_years_count"
                defaultValue={initialValues.kpfu_exp_years_count}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.kpfu_exp_years_count}
                autoComplete="new-password"
                className={touched.kpfu_exp_years_count && errors.kpfu_exp_years_count ? "error" : null}
                readOnly
                disabled
              />
              {touched.kpfu_exp_years_count && errors.kpfu_exp_years_count ? (
                <div className="error-message">{errors.kpfu_exp_years_count}</div>
              ) : null}
            </Form.Group>

            <b>Научно-педагогический стаж</b>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Дата начала</Form.Label>
              <Form.Control
                type="date"
                name="science_exp_date_from"
                defaultValue={initialValues.science_exp_date_from}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.science_exp_date_from}
                autoComplete="new-password"
                className={touched.science_exp_date_from && errors.science_exp_date_from ? "error" : null}
              />
              {touched.science_exp_date_from && errors.science_exp_date_from ? (
                <div className="error-message">{errors.science_exp_date_from}</div>
              ) : null}
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Количество лет</Form.Label>
              <Form.Control
                type="text"
                name="science_exp_years_count"
                defaultValue={initialValues.science_exp_years_count}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.science_exp_years_count}
                autoComplete="new-password"
                className={touched.science_exp_years_count && errors.science_exp_years_count ? "error" : null}
                readOnly
                disabled
              />
              {touched.science_exp_years_count && errors.science_exp_years_count ? (
                <div className="error-message">{errors.science_exp_years_count}</div>
              ) : null}
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Выслуга лет</Form.Label>
              <Form.Control
                type="number"
                name="current_organization_exp_years_count"
                defaultValue={initialValues.current_organization_exp_years_count}
                placeholder="Выберите дату"
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="new-password"
                value={values.current_organization_exp_years_count}
                className={
                  touched.current_organization_exp_years_count && errors.current_organization_exp_years_count
                    ? "error"
                    : null
                }
                readOnly
                disabled
              />
              {touched.current_organization_exp_years_count && errors.current_organization_exp_years_count ? (
                <div className="error-message">{errors.current_organization_exp_years_count}</div>
              ) : null}
            </Form.Group>
            {addEditCertLoading || deleteCertLoading ?
              <div style={{ marginBottom: "10px" }}>
                <Spinner customStyles={customSpinnerStyles} />
              </div> :
              <div>
                {values?.pedagogical_certifications && (
                  <>
                    <b>Педагогическая аттестация</b>
                    {values.pedagogical_certifications
                      .sort((a, b) => a.id - b.id)
                      .map((certification, index) => (
                        <>
                          <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Категория</Form.Label>
                            <Form.Select
                              name={`pedagogical_certifications[${index}].category`}
                              disabled={certification?.isEditing !== true}
                              defaultValue={values.pedagogical_certifications[index].category}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.pedagogical_certifications[index].category}
                              autoComplete="new-password"
                            >
                              <option>Выберите категорию</option>
                              <option value="Первая категория">Первая категория</option>
                              <option value="Высшая категория">Высшая категория</option>
                              <option value="Соответствие занимаемой должности">
                                Соответствие занимаемой должности
                              </option>
                            </Form.Select>
                            {touched.all_pedagogical_certification &&
                            errors.all_pedagogical_certification &&
                            touched.all_pedagogical_certification[index] &&
                            errors.all_pedagogical_certification[index] ? (
                              <div className="error-message">
                                {errors.all_pedagogical_certification[index].category}
                              </div>
                            ) : null}
                          </Form.Group>
                          <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Год присвоения</Form.Label>
                            <Form.Control
                              type="number"
                              name={`pedagogical_certifications[${index}].year`}
                              disabled={certification?.isEditing !== true}
                              defaultValue={values.pedagogical_certifications[index].year}
                              placeholder="Введите год присвоения"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.pedagogical_certifications[index].year}
                              autoComplete="new-password"
                            />
                            {touched.all_pedagogical_certification &&
                            errors.all_pedagogical_certification &&
                            touched.all_pedagogical_certification[index] &&
                            errors.all_pedagogical_certification[index] ? (
                              <div className="error-message">{errors.all_pedagogical_certification[index].year}</div>
                            ) : null}
                          </Form.Group>
                          <container>
                            <Row>
                              <Col>
                                <Button
                                  disabled={certification.isEditing === true}
                                  variant="primary"
                                  type="button"
                                  onClick={() => changeEditing(certification, values, setValues)}
                                >
                                  Изменить
                                </Button>
                              </Col>
                              <Col>
                                <Button
                                  variant="primary"
                                  type="button"
                                  onClick={() =>
                                    deleteCertification(values.pedagogical_certifications[index], values, setValues)
                                  }
                                >
                                  Удалить
                                </Button>
                              </Col>
                              <Col>
                                {certification.isCreated && certification.isEditing && (
                                  <Button
                                    variant="primary"
                                    type="button"
                                    disabled={
                                      !(
                                        values.pedagogical_certifications[index].category &&
                                        values.pedagogical_certifications[index].year
                                      )
                                    }
                                    onClick={async () =>
                                      await addEditCert({
                                        certificationData: values.pedagogical_certifications[index],
                                        values: values,
                                        setValues: setValues,
                                        index: index,
                                        specialistId: specialist.id,
                                      })
                                    }
                                  >
                                    Добавить
                                  </Button>
                                )}
                                {!certification.isCreated && certification.isEditing && (
                                  <Button
                                    variant="primary"
                                    type="button"
                                    disabled={
                                      !(
                                        values.pedagogical_certifications[index].category &&
                                        values.pedagogical_certifications[index].year
                                      )
                                    }
                                    onClick={async () =>
                                      await addEditCert({
                                        certificationData: values.pedagogical_certifications[index],
                                        values: values,
                                        setValues: setValues,
                                        index: index,
                                        specialistId: specialist.id,
                                        edit: true,
                                      })
                                    }
                                  >
                                    Подтвердить
                                  </Button>
                                )}
                              </Col>
                            </Row>
                          </container>
                        </>
                      ))}
                    <Button variant="primary" type="button" onClick={() => createCertification(values, setValues)}>
                      Добавить аттестацию
                    </Button>
                    <hr />
                  </>
                )}
              </div>
            }
            <Button disabled={checkFormSubmit(values)} variant="primary" type="submit">
              Сохранить
            </Button>
          </Form>
        )}
      </Formik>
    </FormWrapper>
  );
};

export default CreateEmployeeData;
