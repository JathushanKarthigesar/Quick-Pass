import React, { useState } from "react";
import { useFormAction } from "react-router-dom";

export function useForm(initalFormValues, validate) {
  const [values, setValues] = useState(initalFormValues);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
    validate({ [name]: value });
  };

  const resetForm = () => {
    setValues(initalFormValues);
    setErrors({});
  };

  return {
    values,
    setValues,
    errors,
    setErrors,
    handleInputChange,
  };
}
