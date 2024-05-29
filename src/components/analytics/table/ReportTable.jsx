import { Row, Table } from "react-bootstrap";
import moment from "moment";
import { ReportTableHeaders } from "@/components/analytics/table/data.js";
import { BaseTableRow, TableHeader } from "@/components/analytics/table/styled.js";
import { ReportSubTable } from "@/components/analytics/table/ReportSubTable.jsx";

export const ReportTable = ({ reportData }) => {
  const getEventTimeRepresentation = (time) => moment(time).format("HH:mm");
  const getEventRepresentation = (event) => `${getEventTimeRepresentation(event.started_at)} - ${event.title}`;
  const getMenuRow = (menu) =>
    menu &&
    menu.dishes.map((item) => (
      <Row>
        <span>{item.name}</span>
      </Row>
    ));
  const getEventRow = (event) =>
    event && (
      <Row>
        <span>{getEventRepresentation(event)}</span>
      </Row>
    );

  return (
    <Table hover>
      <thead>
        {ReportTableHeaders.map((header) => (
          <TableHeader className="border-bottom" $width={header.width}>
            {header.title}
          </TableHeader>
        ))}
      </thead>
      <tbody>
        {reportData.map((reportItem) => (
          <BaseTableRow>
            <td>{reportItem.date}</td>
            <td>{reportItem.visits_count}</td>
            <td>{reportItem.missing_count}</td>
            <td>
              <ReportSubTable data={reportItem.menu} getRowMethod={getMenuRow} />
            </td>
            <td>
              <ReportSubTable data={reportItem.events} getRowMethod={getEventRow} />
            </td>
          </BaseTableRow>
        ))}
      </tbody>
    </Table>
  );
};
