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
    const [isLoading, setIsLoading] = useState(false);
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