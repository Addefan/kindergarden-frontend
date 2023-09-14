import React from 'react';
import {usePortrait} from "../../../hooks/state/portrait_tests";

const DiagnosticsResultsTable = ({ group }) => {
  const { portrait: diagnostics, isLoading: isDiagnosticLoading } = usePortrait();

  // TODO: get data from server

  return (
    <table className="table table-light table-bordered">
      <thead>
        <tr>
          <th>Фамилия, имя ребенка</th>
          <th>Диагностика</th>
          <th>Интерпретация</th>
        </tr>
      </thead>
      <tbody>
      {group.child_set.map((child) => (
        diagnostics.map((diagnostic) => (
        <tr>
          <td>{child.first_name} {child.last_name}</td>
          <td>{diagnostic.title}</td>
          <td>TODO: get result</td>
        </tr>
        ))
      ))}
      </tbody>
    </table>
  );
};

export default DiagnosticsResultsTable;