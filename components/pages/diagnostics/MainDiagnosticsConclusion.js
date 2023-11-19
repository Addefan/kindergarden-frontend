import React from "react";
import {isObjectsEqual} from "../../../utils/objects";
import PassTestLink from "./PassTestLink";

const MainDiagnosticsConclusion = ({conclusions, missedChildren, childrenList, diagnosticHash}) => {
  return (
    <tr>
      <th>Общий балл</th>
      {conclusions?.map((conclusion, index) => (
        <td key={index}>{`${conclusion.score} (уровень ${conclusion.level})`}</td>
      ))}
      {isObjectsEqual(missedChildren, childrenList) && missedChildren.map(child => <PassTestLink key={child.id}
                                                                                                 isVbmapp={!diagnosticHash}
                                                                                                 diagnosticHash={diagnosticHash}
                                                                                                 childId={child.id}/>)}
    </tr>
  );
};

export default MainDiagnosticsConclusion;