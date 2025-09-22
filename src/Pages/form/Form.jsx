import { Button, Stack } from "@mui/material";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import PageHeader from "../../components/PageHeader";

const Form = () => {
  const [open, setOpen] = useState(false);

  const currencies = [
    {
      value: "Admin",
      label: "Admin",
    },
    {
      value: "Manger",
      label: "Manger",
    },
    {
      value: "User",
      label: "User",
    },
  ];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    setOpen(true);
    reset();
  };
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/;

  return (
    <Box
      onSubmit={handleSubmit(onSubmit)}
      component="form"
      sx={{ display: "flex", flexDirection: "column", gap: 3 }}
      noValidate
      autoComplete="off"
    >
      <PageHeader
        PageName={"CREATE USER"}
        SupPageName={"Create a New User Profile"}
      />

      <Stack direction={"row"} sx={{ gap: 3 }}>
        <TextField
          error={Boolean(errors.firstName)}
          helperText={
            errors.firstName ? "This Filled Is Requierd, minmum 5 Char" : null
          }
          {...register("firstName", { required: true, minLength: 5 })}
          sx={{ flex: 1 }}
          label="First name"
          variant="filled"
        />
        <TextField
          error={Boolean(errors.lasttName)}
          helperText={
            errors.lasttName ? "This Filled Is Requierd, minmum 5 Char" : null
          }
          {...register("lasttName", { required: true, minLength: 5 })}
          sx={{ flex: 1 }}
          label="Last name"
          variant="filled"
        />
      </Stack>

      <TextField
        error={Boolean(errors.Email)}
        helperText={
          errors.Email ? "Please Provide a Valid Email Address" : null
        }
        {...register("Email", { required: true, pattern: emailRegex })}
        label="Email"
        variant="filled"
      />

      <TextField
        error={Boolean(errors.phone)}
        helperText={errors.phone ? "Please Provide a Valid phone Number" : null}
        {...register("phone", { required: true, pattern: phoneRegex })}
        label="Contant Number"
        variant="filled"
      />

      <TextField label="Address 1" variant="filled" />
      <TextField label="Address 2" variant="filled" />
      <TextField
        variant="filled"
        id="outlined-select-currency"
        select
        label="Role"
        defaultValue="User"
      >
        {currencies.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>

      <Box sx={{ textAlign: "right" }}>
        <Button
          onClick={handleSubmit}
          type="submit"
          sx={{ textTransform: "capitalize" }}
          variant="contained"
        >
          Create New User
        </Button>

        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          open={open}
          autoHideDuration={2000}
          onClose={() => setOpen(false)}
        >
          <Alert
            onClose={() => setOpen(false)}
            severity="success"
            variant="filled"
            sx={{ width: "100%", color: "white" }}
          >
            Account Created Succesfully
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
};

export default Form;
