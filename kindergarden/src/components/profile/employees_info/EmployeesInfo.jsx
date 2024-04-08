import LineInfoCard from "@/components/shared/info_card/line_info_card/LineInfoCard.jsx";
import BlockInfoCard from "@/components/shared/info_card/block_info_card/BlockInfoCard.jsx";

const EmployeesInfo = ({ data }) => (
  <>
    {data.map(({ values, title, type }) =>
      type === "block" ? (
        <BlockInfoCard key={title} canEdit={false} title={title} data={values} />
      ) : (
        <LineInfoCard key={title} isNotEdit title={title} data={values} />
      )
    )}
  </>
);

export default EmployeesInfo;
