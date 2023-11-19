import React, {useEffect, useState} from "react";
import {isObjectsEqual} from "../../../utils/objects";
import PassTestLink from "./PassTestLink";

const VbmappConclusion = ({conclusions, missedChildren, childrenList, diagnosticHash}) => {
  const [levelKeyMap, _] = useState({
    "первого": "first_level_points",
    "второго": "second_level_points",
    "третьего": "third_level_points"
  })

  return (
    <>
      {Object.keys(levelKeyMap).map(level_name => (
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
        {isObjectsEqual(missedChildren, childrenList) && missedChildren.map(child => <PassTestLink key={child.id}
                                                                                                   isVbmapp={!diagnosticHash}
                                                                                                   diagnosticHash={diagnosticHash}
                                                                                                   childId={child.id}/>)}
      </tr>
    </>
  );
};

export default VbmappConclusion;