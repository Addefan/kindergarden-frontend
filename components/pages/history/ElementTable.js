import React from 'react';
import moment from 'moment';


const ElementTable = ({ element, type }) => {
    const cells = {
        educational_area: element.educational_area.title,
        date: moment(element.start_date).format('DD.MM.YY'),
        time: `с ${element.start_time} по ${element.finish_time}`,
        title: element.title,
        FullName: element.child[0]?.first_name ? element.child[0]?.first_name : 'Это групповое занятие',
        group_or_child:  element.group[0]?.name,
        edArea_title: "ПОКА НЕТ",
        edArea_theme: "ПОКА НЕТ",
        edArea_purpose:"ПОКА НЕТ",
        edArea_literature: "ПОКА НЕТ"
    }

  return (

      <td>
          {cells[type]}
      </td>
  )
};

export default ElementTable;
