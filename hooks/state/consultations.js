import {apiUrl} from "../utils";
import {useContext, useEffect, useMemo, useState} from "react";
import AuthContext from "../../contexts/auth-context";
import axios from "axios";

export const useAllConsultationsDiagnostics = () => {
    const url = `${apiUrl}/appointments`;

    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const {getToken, invalidTokenHandler} = useContext(AuthContext);

    useEffect(() => {
        const fetchData = async () => {
            setIsError(false);
            setIsLoading(true);

            try {
                const result = await axios({
                    method: 'get',
                    url,
                    headers: {
                        'Content-Type': 'application/json',
                        'accept': 'application/json',
                        'Authorization': `Token ${getToken()}`,
                    }
                });

                setData(result?.data);
            } catch (error) {
                invalidTokenHandler(error.response.status)
                setIsError(true);
            }

            setIsLoading(false);
        };

        fetchData();
    }, [url]);

    return {data, isLoading, isError};

};

export const useSpecialistsConsultationsDiagnostics = ({specialistId}) => {
    const url = `${apiUrl}/appointments?specialist=${specialistId}`;

    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const {getToken, invalidTokenHandler} = useContext(AuthContext);

    useEffect(() => {
        const fetchData = async () => {
            setIsError(false);
            setIsLoading(true);
            if (!specialistId){
                setIsError(true)
                return
            }

            try {
                const result = await axios({
                    method: 'get',
                    url,
                    headers: {
                        'Content-Type': 'application/json',
                        'accept': 'application/json',
                        'Authorization': `Token ${getToken()}`,
                    }
                });

                setData(result?.data);
            } catch (error) {
                invalidTokenHandler(error.response.status)
                setIsError(true);
            }

            setIsLoading(false);
        };

        fetchData();
    }, [url]);

    return {data, isLoading, isError};

};

export const useConsultationDiagnosticInfo = ({calendarEventId, calendarEventType, setIsLoading}) => {
    const url = calendarEventType === 'consultation' ? `${apiUrl}/consultations/${calendarEventId}` : `${apiUrl}/primaryDiagnostics/${calendarEventId}`;
    const [data, setData] = useState([]);
    const [isError, setIsError] = useState(false);
    const {getToken, invalidTokenHandler} = useContext(AuthContext);
    useEffect(() => {
        const fetchData = async () => {
            setIsError(false);
            setIsLoading(true);
            if (!calendarEventId){
                setIsError(true)
                return
            }

            try {
                const result = await axios({
                    method: 'get',
                    url,
                    headers: {
                        'Content-Type': 'application/json',
                        'accept': 'application/json',
                        'Authorization': `Token ${getToken()}`,
                    }
                });
                setData(result?.data);
            } catch (error) {
                invalidTokenHandler(error.response.status)
                setIsError(true);
            }

            setIsLoading(false);
        };

        fetchData();
    }, [calendarEventId, url]);

    return {data, isError};

};




export const useFilterConsultationsDiagnostics = (events, filterType) => {
    return useMemo(() => {
        if (filterType !== 'all') {
            return [...events].filter((element) => element.type === filterType)
        } else {
            return events
        }
    }, [filterType, events])
}