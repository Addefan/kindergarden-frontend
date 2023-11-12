import React, {useCallback, useContext, useEffect, useMemo, useRef, useState} from "react";

import moment from 'moment';

import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from "hocs/withRoutesRules";
import NotifierProvider from 'contexts/NotifierContext';

import Header from 'components/shared/moleculs/Header';
import {Calendar, PrinterFill} from "@styled-icons/bootstrap";
import {MainWrapper} from 'components/shared/atoms/MainWrapper/styled';
import {dateRange} from "config/utils";
import axios from "axios";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import {apiUrl} from "../../../hooks/utils";
import AuthContext from "../../../contexts/auth-context";
import {lessonHistory} from "../../../hooks/state/history";
import ElementTable from "./ElementTable";
import {PrintArea} from "./styled";
import Loader from "../../shared/atoms/Loader";
import Alert from "react-bootstrap/Alert";

const dateOptions = {month: 'long', year: 'numeric'};
const resultTable = {labels: []}

const LessonHistory = () => {
    const currentDate = new Date();
    const [hasLessonInCurrentMonth, setHasLessonInCurrentMonth] = useState(false)
    const currentDateStr = moment(currentDate).format('YYYY-MM-DD');
    const [selectedMonth, setSelectedMonth] = useState(currentDateStr);
    const range = dateRange(`${moment().subtract(1, 'years').format('yyyy')}-09-01`, currentDate);
    const {getToken} = useContext(AuthContext);

    const handlePrint = () => {
        const scrollItem = document.getElementById('scroll')
        scrollItem.style.overflowX = 'visible'
        window.print();
        scrollItem.style.overflowX = 'auto'
    }

    const {lesson, isLoading} = lessonHistory();
    const date = useMemo(() => new Date(selectedMonth), [selectedMonth]);
    const queueRef = useRef(0);
    const [renderingTable, setRenderingTable] = useState(false)
    const daysCount = useMemo(() => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), [date]);
    const buttonDictRef = useRef([
        {label: 'Образовательная деятельность', value: false, id: '0', order: 0, name: 'educational_area'},
        {label: 'Дата', value: false, id: '1', order: 0, name: 'date'},
        {label: 'Время', value: false, id: '2', order: 0, name: 'time'},
        {label: 'Название', value: false, id: '3', order: 0, name: 'title'},
        {label: 'Группа или ФИО', value: false, id: '4', order: 0, name: 'group_or_child'},
    ])

    const educationalActivitiesFields = {
        title: {label: 'Название организованной образовательной деятельности (ООД)', name: 'edArea_title'},
        theme: {label: 'Тема организованной образовательной деятельности (ООД)', name: 'edArea_theme'},
        purpose: {label: 'Цель организованной образовательной деятельности (ООД)', name: 'edArea_purpose'},
        literature: {label: 'Используемая литература (автор, название, № ООД, страница)', name: 'edArea_literature'},
    }

    const tableLabels = {
        educational_area: 'Образовательная деятельность',
        date: 'Дата',
        time: 'Время',
        title: 'Название',
        group_or_child: 'Группа или ФИО',
        edArea_title: 'Название организованной образовательной деятельности (ООД)',
        edArea_theme: 'Тема организованной образовательной деятельности (ООД)',
        edArea_purpose: 'Цель организованной образовательной деятельности (ООД)',
        edArea_literature: 'Используемая литература (автор, название, № ООД, страница)'
    }

    const checkLessonsInCurrentMonth = () => {
        if (lesson?.length) {
            let countLessonsFromAnotherMonth = 0;
            for (let index = 0; index < lesson.length; index++) {
                const element = lesson[index];
                const cellDate = moment(date).format('YYYY-MM');
                if (moment(cellDate).isSame(moment(moment(element?.start_date).format('YYYY-MM')))) {
                    setHasLessonInCurrentMonth(true);
                    return; // теперь return остановит выполнение функции
                }
            }
            setHasLessonInCurrentMonth(false);
        } else {
            setHasLessonInCurrentMonth(true);
        }
    };

    useEffect(() => {
        checkLessonsInCurrentMonth()
    }, [selectedMonth]);

    const onChangeElement = () => {
        if (queueRef.current) {
            if (buttonDictRef.current[0].value) {
                resultTable.labels = new Array(queueRef.current + 4)
            } else {
                resultTable.labels = new Array(queueRef.current)
            }
            setRenderingTable(true)
            console.log(buttonDictRef.current)
            for (let i = 0; i < buttonDictRef.current.length; i += 1) {
                const checkOrder = document.getElementById(i);
                checkOrder.disabled = true
                if (buttonDictRef.current[0].value) {
                    const localOrder = buttonDictRef.current[0].order
                    if (buttonDictRef.current[i].value) {
                        if (Number(buttonDictRef.current[i].order) > localOrder) {
                            // resultTable.labels[Number(buttonDict[i].order) + 3] = buttonDict[i].label
                            resultTable.labels[Number(buttonDictRef.current[i].order) + 3] = buttonDictRef.current[i].name
                        }
                        resultTable.labels[Number(buttonDictRef.current[i].order) - 1] = buttonDictRef.current[i].name
                    }
                    resultTable.labels[localOrder] = educationalActivitiesFields.title.name
                    resultTable.labels[localOrder + 1] = educationalActivitiesFields.purpose.name
                    resultTable.labels[localOrder + 2] = educationalActivitiesFields.theme.name
                    resultTable.labels[localOrder + 3] = educationalActivitiesFields.literature.name
                } else if (buttonDictRef.current[i].value) {
                    resultTable.labels[Number(buttonDictRef.current[i].order) - 1] = buttonDictRef.current[i].name
                }
            }
            console.log(resultTable, 'labels')
        }
        else {
            console.log(`Я тут ${queueRef.current}`)
        }
    };

    const handleExport = useCallback((start_date) => {
        const start = moment(start_date).format('YYYY-MM-01');
        const end = moment(start_date).format("YYYY-MM-") + moment().daysInMonth();
        let url = ''
        if (resultTable.labels.length === 0) {
            url = `${apiUrl}/profile/specialist/timetable/export/?start_date=${start}&end_date=${end}`;
        } else {
            let fields = ''
            for (let i = 0; i < resultTable.labels.length; i += 1) {
                fields += `&fields=${resultTable.labels[i]}`
            }
            url = `${apiUrl}/profile/specialist/timetable/export/?start_date=${start}&end_date=${end}${fields}`;
        }

        axios.get(url, {responseType: 'blob', headers: {Authorization: `Token ${getToken()}`}}).then((response) => {
            const href = URL.createObjectURL(response.data);

            const link = document.createElement('a');
            link.href = href;
            link.setAttribute('download', `export_${start}.xlsx`);
            document.body.appendChild(link);
            link.click();

            document.body.removeChild(link);
            URL.revokeObjectURL(href);
        })
    })

    const onDeleteElement = () => {
        setRenderingTable(false)
        resultTable.labels = []
        const checkOrderName = document.getElementsByName(`iam`);
        for (let i = 0; i < checkOrderName.length; i += 1) {
            checkOrderName[i].innerText = "Столбец №0";
            const checkOrder = document.getElementById(i);
            checkOrder.disabled = false
            checkOrder.checked = false
        }
        buttonDictRef.current = [
            {label: 'Образовательная деятельность', value: false, id: '0', order: 0, name: 'educational_area'},
            {label: 'Дата', value: false, id: '1', order: 0, name: 'date'},
            {label: 'Время', value: false, id: '2', order: 0, name: 'time'},
            {label: 'Название', value: false, id: '3', order: 0, name: 'title'},
            {label: 'Группа или ФИО', value: false, id: '4', order: 0, name: 'group_or_child'},
        ]
        queueRef.current = 0;
        console.log('Я тут delete')
    };

    const onClick = event => {
        if (event.target.checked) {
            queueRef.current += 1;
            buttonDictRef.current[event.target.id].order = queueRef.current;
            const checkOrder = document.getElementById(`order${buttonDictRef.current[event.target.id].id}`);
            checkOrder.innerText = `Столбец № ${queueRef.current}`;
        } else {
            const checkOrder = document.getElementById(`order${buttonDictRef.current[event.target.id].id}`);
            const checkOrderName = document.getElementsByName(`iam`);
            for (let i = 0; i < checkOrderName.length; i += 1) {
                if (Number(checkOrderName[i].innerText) > Number(checkOrder.innerText)) {
                    checkOrderName[i].innerText = Number(checkOrderName[i].innerText) - 1;
                    buttonDictRef.current[i].order -= 1;
                }
            }
            queueRef.current -= 1;
            buttonDictRef.current[event.target.id].order = 0;
            checkOrder.innerText = "Столбец №0";
        }
        buttonDictRef.current[event.target.id].value = !buttonDictRef.current[event.target.id].value;
        console.log(queueRef.current, 'click')
        console.log(buttonDictRef.current, 'click dict')

    };

    const handleChangeMonth = (event) => {
        console.log(queueRef.current, 'handelechangemonth')
        setSelectedMonth(event.target.value);
    }
    return (
        <NotifierProvider>
            <Header/>
            <MainWrapper>
                {isLoading ? <Loader/> :
                    <PrintArea className="container-fluid">
                        <div className="btn-toolbar mb-3 mt-2">
                            <div className="input-group">
                                <button
                                    style={{marginRight: '0.25rem'}}
                                    id="print-button"
                                    type="button"
                                    className="btn btn-outline-secondary btn-print"
                                    onClick={handlePrint}
                                >
                                    <PrinterFill className="me-2 noPrint" width={16} height={16}/>
                                    Печать
                                </button>
                            </div>
                            <div className="input-group noPrint">
                                <button
                                    id="export-button"
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => handleExport(selectedMonth)}
                                >
                                    <div width={16} height={16}/>
                                    Экспортировать
                                </button>
                            </div>
                        </div>
                        <div className="input-group me-2 noPrint" style={{marginBottom: '1rem'}}>
                            <label className="input-group-text" htmlFor="month">
                                <Calendar width={16} height={16} className="me-2"/>
                                <select name="" id="month" className="form-control float-right"
                                        onChange={(e) => handleChangeMonth(e)}>
                                    {range.map((_date) => {
                                        const dateStr = new Date(_date).toLocaleDateString('ru', dateOptions);
                                        return (
                                            <option value={_date}
                                                    selected={selectedMonth.substring(0, 7) === _date.substring(0, 7)}>{dateStr[0].toUpperCase()}{dateStr.slice(1)}</option>
                                        )
                                    })}
                                </select>
                            </label>
                        </div>
                        <p id="error"></p>
                        <Form className="noPrint" style={{marginTop: '2rem', marginBottom: '2rem'}}>
                            {buttonDictRef.current.map((element) => (
                                <div key={element.label} className="mb-3">
                                    <Form.Check
                                        id={element.id}
                                        onChange={onClick}
                                        type="checkbox"
                                        label={element.label}
                                    />
                                    <p id={`order${element.id}`} name='iam'>Столбец №{element.order}</p>
                                </div>
                            ))}
                            <Button type="button" className="btn btn-primary" style={{marginRight: '2rem'}} onClick={onChangeElement}>
                                Применить
                            </Button>
                            <Button className="btn btn-primary" onClick={onDeleteElement}>
                                Сбросить настройки
                            </Button>
                        </Form>
                        {hasLessonInCurrentMonth && renderingTable && resultTable.labels ? (
                            <div id='scroll' style={{overflowX: 'auto'}}>
                                <table className="table table-light table-bordered">
                                    <thead>
                                    <tr>
                                        {Array.from({length: resultTable.labels.length}, (_, index) => (
                                                <>
                                                    <th>{tableLabels[resultTable.labels[index]]}</th>
                                                </>
                                            )
                                        )}

                                    </tr>
                                    </thead>
                                    <tbody>
                                    {Array.from({length: daysCount}, (_, index) => (Array.from({length: lesson?.length}, (_array, element) => {
                                            const newDate = new Date(date.getFullYear(), date.getMonth(), index + 1);
                                            const cellDate = moment(newDate).format('YYYY-MM-DD');

                                            if (moment(cellDate).isSame(moment(lesson[element]?.start_date))) {
                                                return (
                                                    <tr>
                                                        {Array.from({length: resultTable.labels.length}, (_title, title_index) => (<>
                                                                    <ElementTable element={lesson[element]}
                                                                                  type={resultTable.labels[title_index]}/>
                                                                </>
                                                            )
                                                        )}
                                                    </tr>
                                                )
                                            }
                                            return null
                                        }
                                    )))}
                                    </tbody>
                                </table>
                            </div>
                        ) : !hasLessonInCurrentMonth ? (
                                <Alert variant="secondary">
                                    На протяжении данного месяца уроки не проводились
                                </Alert>
                            ) :
                            (<div>Выберите поля</div>)}
                    </PrintArea>}
            </MainWrapper>
        </NotifierProvider>
    )
}
export default withRoutesRules(withAuthSecurity(LessonHistory));