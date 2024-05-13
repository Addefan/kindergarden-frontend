import { Vega } from "react-vega";
import { ChartWrapper, spec } from "@/components/employees_dashboard/styled.js";

const KidsVisitingChart = ({ data, title }) => (
  <ChartWrapper>
    <Vega
      spec={{
        ...spec(),
        title: {
          text: title,
          fontSize: 16,
        },
        data: { values: data },
      }}
      actions={false}
    />
  </ChartWrapper>
);

export default KidsVisitingChart;
