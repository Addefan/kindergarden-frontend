export const modifyDataConsultationsDiagnosticsAnalytics = (data) => {
  Object.entries(data.ages).forEach(([, info]) => {
    Object.entries(info).forEach(([age]) => {
      if (age % 10 === 1 && age % 100 !== 11) {
        info[`${age} год`] = info[age];
      } else if ([2, 3, 4].includes(age % 10) && ![12, 13, 14].includes(age % 100)) {
        info[`${age} года`] = info[age];
      } else {
        info[`${age} лет`] = info[age];
      }
      delete info[age];
    });
  });
  return data;
};

export const prepareDataForPieChart = (data) => {
  const labels = [];
  const values = [];
  Object.entries(data).forEach(([key, value]) => {
    labels.push(key);
    values.push(value);
  });
  return { labels, values };
};
