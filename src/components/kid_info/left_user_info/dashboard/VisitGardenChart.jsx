import { Vega } from "react-vega";
import { spec, Title } from "@/components/kid_info/left_user_info/dashboard/styled.js";

const VisitGardenChart = ({ data, title }) => (
  <>
    <Title>{title}</Title>
    <Vega
      spec={{
        ...spec(),
        data: { values: data },
      }}
      actions={false}
    />
  </>
);

export default VisitGardenChart;
