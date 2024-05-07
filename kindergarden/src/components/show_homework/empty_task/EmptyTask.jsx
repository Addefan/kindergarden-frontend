import { Button } from "@/components/show_homework/empty_task/styled.js";
import { Pen } from "@styled-icons/bootstrap";

const EmptyTask = ({ searchParams }) => {
  return (
    <>
      <h2>За эту дату нет домашнего задания </h2>
      {/*TODO: add EDIT_HOMEWORK*/}
      {/*<Link passHref route={EDIT_HOMEWORK.name} params={searchParams}>*/}
        <Button type="button" className="btn">
          <Pen width={20} height={17} /> Указать домашнее задание
        </Button>
      {/*</Link>*/}
    </>
  );
};

export default EmptyTask;