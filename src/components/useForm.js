import React, { useState, useEffect } from "react";

const useForm = (initialFieldvalues) => {

    const [values, setvalues] = useState({
        Name: '',
        gameGenre: '',
        price: '',
        releasedate: '',

    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setvalues((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return {
        values,
        setvalues,
        handleChange,

    };
}

export default useForm;