export const timesheetsData = [
    {
        id: 0,
        date: new Date('12.01.2021'),
    },
    {
        id: 1,
        date: new Date('11.01.2021'),
    },
    {
        id: 2,
        date: new Date('10.01.2021'),
    },
    {
        id: 3,
        date: new Date('09.01.2021'),
    }
];

export const getData = (id) => timesheetsData.find((timesheet) => id === timesheet.id);
