import React from 'react';
import LineInfoCard from 'components/shared/moleculs/LineInfoCard/LineInfoCard';
import BlockInfoCard from 'components/shared/moleculs/BlockInfoCard';

const EmployeesInfo = ({ data }) => (
 <>
   {
     data.map(({ values, title, type }) => type === 'block' ? <BlockInfoCard title={title} data={values} /> : <LineInfoCard title={title} data={values} /> )
   }
 </>
);

export default EmployeesInfo;