import React from "react";
import {Table, Form} from "react-bootstrap";
import {BaseTableRow, TableHeader10, TableHeader15, TableHeader20, TableHeader5} from "./styled"

const SpecialistsInfoTable = ({tableData, handleChange}) => (
        <Table hover>
            <thead>
            <BaseTableRow>
                <TableHeader15>ФИО</TableHeader15>
                <TableHeader5>Центр семейного сопровождения</TableHeader5>
                <TableHeader20>Группы</TableHeader20>
                <TableHeader15>Образование</TableHeader15>
                <TableHeader5>Стаж</TableHeader5>
                <TableHeader15>Портфолио</TableHeader15>
                <TableHeader10>Пед. аттестации</TableHeader10>
                <TableHeader15>Заполненность профиля</TableHeader15>
            </BaseTableRow>
            </thead>
            <tbody>
            {tableData.map((specialist) => (
                <BaseTableRow key={specialist.id}>
                    <td>{specialist.first_name} {specialist.last_name}</td>
                    <td>{specialist.fam_sup_center}
                        <Form.Check
                            type="checkbox"
                            checked={specialist.is_in_fam_sup_center}
                            onChange={(e) => handleChange(tableData, specialist.id)}
                        />
                    </td>
                    <td>{specialist.working_groups}</td>
                    <td>{specialist.university_degree}</td>
                    <td>{specialist.overall_exp_years_count}</td>
                    <td><a href={specialist.kpfu_employee_page_url}>
                        {specialist.first_name}</a>
                    </td>
                    <td>{specialist.pedagogical_certifications}</td>
                    <td>{specialist.profile_completeness} %</td>
                </BaseTableRow>
            ))}
            </tbody>
        </Table>)


export default SpecialistsInfoTable
