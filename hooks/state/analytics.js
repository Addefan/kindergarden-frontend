import {apiUrl} from "../utils";
import {useContext, useEffect, useState} from "react";
import AuthContext from "../../contexts/auth-context";
import axios from "axios";

export const useCertificationsStat = () => {
    const url = `${apiUrl}/pedagogical_certifications/stats`;
    const categories = {
        'High category': 'Высшая категория',
        'First category': 'Первая категория',
        'Fitness for the job': 'СЗД'
    }
    const [data, setData] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const { getToken, invalidTokenHandler } = useContext(AuthContext);

    useEffect(() => {
        const dataForPie = (data) => {
            let labels = []
            let values = []
            data.map((element) => {
                labels.push(categories[element.category])
                values.push(element.quantity)
            })
            return {labels: labels, values: values}
        }
        const fetchData = async () => {
            setIsError(false)
            setIsLoading(true)
            try{
                const response = await axios({
                    method: 'get',
                    url: url,
                    headers: {
                        'Content-Type': 'application/json',
                        'accept': 'application/json',
                        'Authorization': `Token ${getToken()}`,
                        }
                    }
                )
                setData(dataForPie(response.data))
            }
            catch (e) {
                setIsError(true)
            }
            setIsLoading(false)
        }
        fetchData()
    }, [url]);

    return {data, isLoading}
}

export const useTableData = () => {
    const url = `${apiUrl}/specialists/`;
    const [data, setData] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [changedData, setChangedData] = useState({})
    const { getToken, invalidTokenHandler } = useContext(AuthContext);


    useEffect(() => {
        setIsLoading(true)
        // TODO методы должны назваться глаголами, а не существительными
        const dataForTable = (data) => {
                data = data.map((specialist) => {
                    const modifiedSpecialist = {}; // Создаем объект для модифицированных свойств
                    for (const key in specialist){
                        const value = specialist[key];
                        if (Array.isArray(value) && value.length > 1) {
                            modifiedSpecialist[key] = value.join(';\n');
                        } else {
                            modifiedSpecialist[key] = value;
                        }
                    }
                    return modifiedSpecialist
                })
                return data
            }
            const fetchData = async () => {
                setIsError(false)
                setIsLoading(true)
                try{
                    const response = await axios({
                            method: 'get',
                            url: url,
                            headers: {
                                'Content-Type': 'application/json',
                                'accept': 'application/json',
                                'Authorization': `Token ${getToken()}`,
                            }
                        }
                    )
                    setData(dataForTable(response.data))
                }
                catch (e) {
                    setIsError(true)
                }
                setIsLoading(false)
            }
            fetchData()
        }, [url, changedData]);


        const changeTableData = async (tableData, specialistID) => {
        setIsLoading(true)
        const changedSpecialist = tableData.filter((specialit) => specialit.id === specialistID).map(
            (specialist) => ({...specialist, is_in_fam_sup_center: !specialist.is_in_fam_sup_center})
        )
        fetch(
            url + `${specialistID}/`,
            {
                method: 'put',
                    body: JSON.stringify(changedSpecialist.pop()),
                    headers: {
                    'Content-Type': 'application/json',
                        'accept': 'application/json',
                        'Authorization': `Token ${getToken()}`,
                }
            }
        ).then( async response => {
            setChangedData(tableData.map((specialist) =>
                specialist.id === specialistID ? {...changedSpecialist.pop()} : {...specialist}))
            }
        ).catch(async error => {
            setIsError(error)
        })
        setIsLoading(false)
    }
    return {data, isLoading, changeTableData}
}