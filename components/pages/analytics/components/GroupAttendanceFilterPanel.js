import React, { useState } from "react";
import moment from "moment";
import { useGroups } from "../../../../hooks/state/groups";
import { GroupAttendanceFormButton } from "../styled";
import { DateSelect } from "../../../shared/moleculs/FormComponents/DateSelect";
import { FormSelect } from "../../../shared/moleculs/FormComponents/FormSelect";

export const GroupAttendanceFilterPanel = ({ fetchGroupAttendanceData, groupAttendanceUrl }) => {
  const getGroupAttendanceUrl = (group) => (group ? `${groupAttendanceUrl}/${group.id}` : groupAttendanceUrl);
  const [date, setDate] = useState(moment().format("YYYY-MM-DD"));
  const handleChangeDate = (event) => {
    setDate(event.target.value);
  };
  const [selectedGroup, setSelectedGroup] = useState(null);
  const { data: groups } = useGroups();
  const handleChangeGroup = (event) => {
    if (event.target.value) {
      const id = +event.target.value;
      const newGroup = groups.find((group) => group.id === id);

      setSelectedGroup(newGroup);
    } else {
      setSelectedGroup(null);
    }
  };

  return (
    <>
      <DateSelect initialValue={date} handleChangeDate={handleChangeDate} />
      <div className="input-group me-2 my-2" role="group" aria-label="First group">
        <FormSelect defaultValue={null} labelId="group" handleChangeValue={handleChangeGroup}>
          <>
            <option value={null}>Все группы</option>
            {groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </>
        </FormSelect>
      </div>
      <GroupAttendanceFormButton
        onClick={() => fetchGroupAttendanceData({ date }, getGroupAttendanceUrl(selectedGroup))}
      >
        Применить
      </GroupAttendanceFormButton>
    </>
  );
};
