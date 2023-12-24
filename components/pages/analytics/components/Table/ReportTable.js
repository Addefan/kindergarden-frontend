import React from "react";
import { Table } from "react-bootstrap";
import { ReportTableHeaders } from "./data";
import { BaseTableHead, BaseTableRow } from "./styled";

export const ReportTable = ({ reportData }) => (
  <Table hover>
    <thead>
      {ReportTableHeaders.map((header) => (
        <BaseTableHead>{header}</BaseTableHead>
      ))}
    </thead>
    <tbody>
      {reportData.map((reportItem) => (
        <BaseTableRow>
          {Object.values(reportItem).map((value) => (
            <td>{value}</td>
          ))}
        </BaseTableRow>
      ))}
    </tbody>
  </Table>
);
