import { Formik } from "formik";
import { Form } from "react-bootstrap";
import { StyledButton, UploadTitle } from "@/components/child_profile/scan_form/styled.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { updatePmpkApi } from "@/api/action/child.js";

const initialValue = (child) => ({
  pmpk: child.pmpk,
});

const ScanForm = ({ child }) => {
  const [updatePmpk] = useLoaderAndErrors(updatePmpkApi);

  const getFileName = (file) => file.split("/").at(-1);

  return (
    <Formik onSubmit={(values) => updatePmpk({ id: child.id, values })} initialValues={initialValue(child)}>
      {({ handleBlur, setFieldValue, handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          {child.pmpk && (
            <>
              <UploadTitle>Загруженный файл</UploadTitle>
              <ul>
                <>
                  <a target="_blank" rel="noreferrer" href={child.pmpk} className="btn btn-sm btn-outline-secondary">
                    {getFileName(child.pmpk)}
                  </a>
                </>
              </ul>
            </>
          )}

          <UploadTitle>Загрузите результаты психолого-медико-педагогической комиссии</UploadTitle>
          <Form.Control
            name="pmpk"
            type="file"
            onChange={(event) => setFieldValue("pmpk", event.target.files[0])}
            onBlur={handleBlur}
          />
          <StyledButton variant="primary" type="submit">
            Сохранить
          </StyledButton>
        </Form>
      )}
    </Formik>
  );
};

export default ScanForm;
