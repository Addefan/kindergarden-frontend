import LineInfoCard from "@/components/shared/info_card/line_info_card/LineInfoCard.jsx";
import BlockInfoCard from "@/components/shared/info_card/block_info_card/BlockInfoCard.jsx";

const EmployeesInfo = ({ data }) => (
  <>
    {data.map(({ values, title, type }) =>
      type === "block" ? (
        <BlockInfoCard canEdit={false} title={title} data={values} />
      ) : (
        <LineInfoCard isNotEdit title={title} data={values} />
      )
    )}
  </>
);

export default EmployeesInfo;
