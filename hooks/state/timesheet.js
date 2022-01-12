import { useEffect, useState, useContext } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';

export const useGroupVisits = () => {
    const urlVisits = `http://api-ds.a.uenv.ru/api/v1/groupVisits/`;
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const { getToken } = useContext(AuthContext);

    useEffect(() => {
        const fetchData = async () => {
            setIsError(false);
            setIsLoading(true);

            try {
                const res = await axios({
                    method: 'GET',
                    url,
                    headers: {
                        'Content-Type': 'application/json',
                        'accept': 'application/json',
                        'Authorization': `Token ${getToken()}`,
                    }
                });

                setData(res?.data?.results);
            } catch (error) {
                setIsError(true);
            }

            setIsLoading(false);
        };

        fetchData();
    }, []);

    return { data, isLoading, isError };
}