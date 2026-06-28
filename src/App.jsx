import { useState } from "react";
import { Typography, TextField, Box, Button } from "@mui/material";



const validate = ({ fullName, quantity, date }) => {
  const errors = {};
  // FULL NAME VALIDATIONS
  if (!fullName.trim()) {
    errors.fullName = "Full name is required.";
  }
  // QUANTITY VALIDATIONS
  if (quantity === "") {
    errors.quantity = "Quantity is required.";
  }
  // DATE VALIDATIONS
  // Date.now() // use this to compare to the user's date , this would make sense first glance, however it gives me the date since January 1 1970.
  // rather I can make a new Date and get th date off of that. Then use it to compare

  const currentDate = new Date();
  const today = currentDate.toISOString().split('T')[0]
  if( date < today){
    errors.date = "Please enter a valid date."
  }
  

  
  return errors
}

export default function Form(){
  const [values, setValues] = useState({ fullName: "", quantity: "", date: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const {name, value} = e.target
    const newValues = { ...values, [name]: e.target.value };
    setValues(newValues);
    // console.log(newValues.fullName, newValues.quantity, newValues.date)
  }
  const handleSubmit = () => {
    const newErrors = validate(values);
    setErrors(newErrors);
  };
  return(
    <>
      <Typography variant="h5" sx={{ mb: 1 }}>
          Full Name
      </Typography>
      <TextField
          type="text"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          error={Boolean(errors.fullName)}
          helperText={errors.fullName || " "}
      />
      <Box>
        <Typography variant="h5" sx={{ mb: 1 }}>
          Quantity (Tickets)
        </Typography>
        <TextField
          type="number"
          name="quantity"
          value={values.quantity}
          onChange={handleChange}
          error={Boolean(errors.quantity)}
          helperText={errors.quantity || " "}
        />
      </Box>

      <Box>
        <Typography variant="h5" sx={{ mb: 1 }}>
          Enter Future Date
        </Typography>
        <TextField
          type="date"
          name="date"
          value={values.date}
          onChange={handleChange}
          error={Boolean(errors.date)}
          helperText={errors.date || " "}
        />
      </Box>

      <Button
        sx={{ m:1 }}
        onClick={handleSubmit}
      >
        Submit
      </Button>
    </>
  )
}