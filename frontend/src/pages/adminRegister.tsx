import AdminRegisterForm from "../components/adminRegisterForm/adminRegisterForm";
import { createStyles } from "@mantine/core";

const useStyles = createStyles((theme) => ({
  background: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
}));

const AdminRegister = () => {
  const { classes } = useStyles();
  return (
    <div className={classes.background}>
      <div>
        <AdminRegisterForm />
      </div>
    </div>
  );
};

export default AdminRegister;
