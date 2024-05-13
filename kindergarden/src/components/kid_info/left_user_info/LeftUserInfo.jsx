import { LeftColumn, Title } from "@/components/kid_info/styled.js";
import VisitGardenChart from "@/components/kid_info/left_user_info/dashboard/VisitGardenChart.jsx";
import Parent from "@/components/kid_info/left_user_info/Parent.jsx";

const LeftUserInfo = ({ child }) => {
  const { attended, notAttended, individualAttended, individualNotAttended, parent } = child;

  return (
    <>
      <LeftColumn>
        {parent && <Title> Информация о родителях </Title>}
        {parent && parent?.map((user) => <Parent parent={user} />)}

        {/* {application.length !== 0 && <Application application={application[0]}/>} */}

        <Title> Анализ посещаемости </Title>

        {!!attended || !!notAttended ? (
          <div style={{ overflowX: "auto" }}>
            <VisitGardenChart
              title="Табель посещаемости Десткого сада"
              data={[
                { category: "Посетил", value: attended },
                { category: "Пропущено", value: notAttended },
              ]}
            />
          </div>
        ) : (
          "У нас нет данных"
        )}
        {(!!individualNotAttended || !!individualNotAttended) && (
          <div style={{ overflowX: "auto" }}>
            <VisitGardenChart
              title="Табель посещаемости индивидуальных занятий"
              data={[
                { category: "Посетил", value: individualAttended },
                { category: "Пропущено", value: individualNotAttended },
              ]}
            />
          </div>
        )}
      </LeftColumn>
    </>
  );
};

export default LeftUserInfo;
