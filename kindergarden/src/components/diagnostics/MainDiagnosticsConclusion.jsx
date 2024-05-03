import { isObjectsEqual } from "@/services/objects.js";
import PassTestLink from "@/components/diagnostics/PassTestLink.jsx";

const MainDiagnosticsConclusion = ({ conclusions, missedChildren, childrenList, diagnosticHash }) => (
  <tr>
    <th>Общий балл</th>
    {conclusions?.map((conclusion, index) => (
      <td key={index}>{`${conclusion.score} (уровень ${conclusion.level})`}</td>
    ))}
    {isObjectsEqual(missedChildren, childrenList) &&
      missedChildren.map((child) => (
        <PassTestLink key={child.id} isVbmapp={!diagnosticHash} diagnosticHash={diagnosticHash} childId={child.id} />
      ))}
  </tr>
);

export default MainDiagnosticsConclusion;
