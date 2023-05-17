import React, {useMemo, useState} from 'react';
import moment from 'moment';
import { Link } from 'routes';
import {GROUPS} from 'config/routes';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { lessonHistory } from "hooks/state/history";

const resultTable = {labels: []}

const Table = ({selectedMonth }) => {

    const { lesson } = lessonHistory();
    const date = useMemo(() => new Date(selectedMonth), [selectedMonth]);
    let queue = 0
    const [renderingTable, setRenderingTable] = useState(false)
    const daysCount = useMemo(() => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), [date]);
    const buttonDict = [
        { label: 'Образовательная деятельность',  value: false, id: '0', order: 0},
        { label: 'Дата', value: false, id: '1', order: 0},
        { label: 'Время', value: false, id: '2', order: 0},
        { label: 'Название', value: false, id: '3', order: 0},
        { label: 'ФИО',  value: false, id: '4', order: 0},
        { label: 'Группа', value: false, id: '5', order: 0}]

    const educationalActivitiesFields = {
        title: {label: 'Название организованной образовательной деятельности (ООД)'},
        theme: {label: 'Тема организованной образовательной деятельности (ООД)'},
        purpose: {label: 'Цель организованной образовательной деятельности (ООД)'},
        literature: {label: 'Используемая литература (автор, название, № ООД, страница)'},
    }

    const onChangeElement = () => {
        if (queue) {
            if (buttonDict[0].value) {
                resultTable.labels = new Array(queue + 4)
            } else {
                resultTable.labels = new Array(queue)
            }
            setRenderingTable(true)
            for (let i = 0; i < buttonDict.length; i+=1){
                const checkOrder = document.getElementById(i);
                checkOrder.disabled = true
                if (buttonDict[0].value) {
                    const localOrder = buttonDict[0].order
                     if (buttonDict[i].value) {
                         if (Number(buttonDict[i].order)  > localOrder){
                             resultTable.labels[Number(buttonDict[i].order) + 3] = buttonDict[i].label
                         }
                        resultTable.labels[Number(buttonDict[i].order) - 1] = buttonDict[i].label
                    }
                     resultTable.labels[localOrder ] = educationalActivitiesFields.title.label
                     resultTable.labels[localOrder + 1] = educationalActivitiesFields.purpose.label
                     resultTable.labels[localOrder + 2] = educationalActivitiesFields.theme.label
                     resultTable.labels[localOrder + 3] = educationalActivitiesFields.literature.label
                } else if (buttonDict[i].value) {
                        resultTable.labels[Number(buttonDict[i].order) - 1] = buttonDict[i].label
                }
            }
        }
    };

    const onDeleteElement = () => {
        setRenderingTable(false)
        resultTable.labels = []
        const checkOrderName = document.getElementsByName(   `iam`);
        for (let i = 0; i < checkOrderName.length; i+=1){
            checkOrderName[i].innerText = 0;
            const checkOrder = document.getElementById(i);
            checkOrder.disabled = false
            checkOrder.checked = false
        }
        queue = 0;
    };

    const onClick = event => {
        if (event.target.checked){
            queue += 1;
            buttonDict[event.target.id].order = queue;
            const checkOrder = document.getElementById(   `order${buttonDict[event.target.id].id}`);
            checkOrder.innerText = queue;
        } else {
            const checkOrder = document.getElementById(   `order${buttonDict[event.target.id].id}`);
            const checkOrderName = document.getElementsByName(   `iam`);
            for (let i = 0; i < checkOrderName.length; i+=1){
                if (Number(checkOrderName[i].innerText) > Number(checkOrder.innerText)){
                    checkOrderName[i].innerText = Number(checkOrderName[i].innerText) - 1
                }
            }
            queue -= 1;
            buttonDict[event.target.id].order = 0;
            checkOrder.innerText = 0;
        }
        buttonDict[event.target.id].value = !buttonDict[event.target.id].value;
    };

  return (
      <>
          <p id="error"> </p>
          <Form style={{marginTop: '2rem', marginBottom: '2rem'}}>
              {buttonDict.map((element) => (
        <div key={element.label} className="mb-3">
          <Form.Check
            id={element.id}
            onChange={onClick}
            type="checkbox"
            label={element.label}
          />
            <p id={`order${element.id}`} name='iam'>{element.order}</p>
        </div>
              ))}
              <Button className="btn btn-primary" style={{marginRight: '2rem'}} onClick={onChangeElement}>
                  Применить
              </Button>
              <Button className="btn btn-primary" onClick={onDeleteElement}>
                  Сбросить настройки
              </Button>
          </Form>
          { renderingTable && resultTable.labels ? (
              <>
                    <table className="table table-light table-bordered">
                <thead>
                <tr>
                    {Array.from({ length: resultTable.labels.length }, (_, index) => {
                        return (
                        <>
                            <th>{resultTable.labels[index]}</th>
                        </>
                        )})}

            </tr>
                </thead>
              <tbody>
              {Array.from({ length: daysCount }, (_, index) => ( Array.from({length: lesson?.length}, (_array, element) => {
                  const newDate = new Date(date.getFullYear(), date.getMonth(), index + 1);
                       const cellDate = moment(newDate).format('YYYY-MM-DD');

                      if (moment(cellDate).isSame(moment(lesson[element]?.start_date))){
                          return(
                              <tr>
                                  <td>{moment(cellDate).format('DD.MM.YY')}</td>
                                  <td>с {lesson[element].start_time} по {lesson[element].finish_time}</td>
                                  <td>{lesson[element].title}</td>
                                  { lesson[element].is_individual ? (
                                      <td>{lesson[element].child[0].first_name}</td>
                                  ): (
                                      <td>
                                          <Link href={{ pathname: GROUPS.pattern, query:{ group: lesson[element].group[0].id }}}>
                                              {lesson[element].group[0].name}
                                          </Link>
                                      </td>
                                  )}
                                  <td>{lesson[element].purpose}</td>

                              </tr>
                          )}
                      return null
              }
              )))}
            </tbody>
        </table>
              </>
          ) : ( <div>Выберите поля</div>)}
      </>
  )
};

export default Table;
