import { useState } from "react";
import moment from "moment";
import { DateSelect } from "@/components/shared/form_components/DateSelect.jsx";
import { FormSelect } from "@/components/shared/form_components/FormSelect.jsx";
import { GroupAttendanceFormButton } from "@/components/dashboard/group_attendance/styled.js";

export const GroupAttendanceFilterPanel = ({ fetchGroupAttendanceData, groupAttendanceUrl, groups }) => {
  const getGroupAttendanceUrl = (group) => (group ? `${groupAttendanceUrl}/${group.id}` : groupAttendanceUrl);
  const [date, setDate] = useState(moment().format("YYYY-MM-DD"));
  const handleChangeDate = (event) => {
    setDate(event.target.value);
  };
  const [selectedGroup, setSelectedGroup] = useState(null);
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
      <DateSelect title="Дата&nbsp;&nbsp;&nbsp;" initialValue={date} handleChangeDate={handleChangeDate} />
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
