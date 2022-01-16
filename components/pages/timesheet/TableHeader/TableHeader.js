import React from 'react';

const TableHeader = ({ date }) => {

    const renderDays = (start) => {
        const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        let r_days = "<tr>";
        for (start; start <= end; start.setDate(start.getDate() + 1)) {
            r_days = `${r_days} <td>${start.getDate()}</td>`;
        }
        r_days = `${r_days} </tr>`;
        const table = `<table>${r_days}</table>`;
        return table;
    }

    return (
        <thead>
            <tr>
                <td rowSpan="2">№</td>
                <td rowSpan="2">Фамилия, имя ребенка</td>
                <td>{date.toLocaleString('ru-RU', { month: 'long', year: 'numeric'})}</td>
                <td colSpan="2">Кол-во рабочих дней</td>
            </tr>
            <tr>
                <td className="days"> <div dangerouslySetInnerHTML={{__html: renderDays(date)}} /></td>
                <td> <p style={{ writingMode: 'vertical-rl' }}> Пропуск </p> </td>
                <td> <p style={{ writingMode: 'vertical-rl' }}> Посещение </p> </td>
            </tr>
        </thead>
    )
}


export default TableHeader;