import { isObjectsEqual } from "@/services/objects.js";
import PassTestLink from "@/components/diagnostics/PassTestLink.jsx";
import { levelKeyMap } from "@/components/diagnostics/utils.js";

const VbmappConclusion = ({ conclusions, missedChildren, childrenList, diagnosticHash }) => (
  <>
    {Object.keys(levelKeyMap).map((level_name) => (
      <tr key={level_name}>
        <th>Баллы {level_name} уровня</th>
        {conclusions?.map((conclusion, index) => (
          <td key={index}>{conclusion[levelKeyMap[level_name]]}</td>
        ))}
      </tr>
    ))}
    <tr>
      <th>Уровень</th>
      {conclusions?.map((conclusion, index) => (
        <td key={index}>{conclusion.level}</td>
      ))}
      {/* TODO лучше сравнить не сами объекты, а кол-во. Кажется, разницы здесь не будет */}
      {isObjectsEqual(missedChildren, childrenList) &&
        missedChildren.map((child) => (
          <PassTestLink key={child.id} isVbmapp={!diagnosticHash} diagnosticHash={diagnosticHash} childId={child.id} />
        ))}
    </tr>
  </>
);

export default VbmappConclusion;
