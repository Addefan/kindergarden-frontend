import React from 'react';
import moment from 'moment';


const ElementTable = ({ element, type }) => {
    const cells = {
        educational_area: element.educational_area.title,
        date: moment(element.start_date).format('DD.MM.YY'),
        time: `с ${element.start_time} по ${element.finish_time}`,
        title: element.title,
        group_or_child:  element.child[0]?.first_name ? element.child[0]?.first_name : element.group[0]?.name,
        edArea_title: element.organized_educational_activities[0]?.title ? element.organized_educational_activities[0]?.title : 'Отсутствует',
        edArea_theme: element.organized_educational_activities[0]?.theme ? element.organized_educational_activities[0]?.theme : 'Отсутствует',
        edArea_purpose: element.organized_educational_activities[0]?.purpose ? element.organized_educational_activities[0]?.purpose : 'Отсутствует',
        edArea_literature: element.organized_educational_activities[0]?.literature ? element.organized_educational_activities[0]?.literature : 'Отсутствует'
    }

  return (

      <td>
          {cells[type]}
      </td>
  )
};

export default ElementTable;
