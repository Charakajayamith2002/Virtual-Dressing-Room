import React from 'react';
import {
  Anchor,
  Button,
  Card,
  PasswordInput,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconX } from "@tabler/icons-react";
import { useRegisterAdmin } from "../../hooks/useSignUpAdmin";

const AdminRegisterForm = () => {
  const { registerAdmin, isLoading } = useRegisterAdmin();

  // handle the form
  const registerForm = useForm({
    validateInputOnChange: true,

    initialValues: {
      fullName: "",
      email: "",
      password: "",
    },
    validate: {
      email: (value) =>
        /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value) ? null : "invalid email",
      password: (value) =>
        value.length >= 6 ? null : "Password should be at least 6 characters",
    },
  });

  // handle Submit
  const handleSubmit = async (values: { fullName: string; email: string; password: string }) => {
    const error = await registerAdmin(values.fullName, values.email, values.password);

    // if error happens when registering, this error message will be appeared
    if (error) {
      showNotification({
        title: "Registration failed",
        message: error,
        color: "red",
        icon: <IconX />,
        autoClose: 2500,
        radius: "xl",
        withBorder: true,
        withCloseButton: false,
      });
    }
  };

  return (
    <Card withBorder radius={"lg"} w={"500px"} mx={"auto"} shadow="xl" mt={"20vh"}>
      <Card.Section withBorder p={20}>
        <Text size={20} weight={500} ta={"center"}>
          Register as an admin
        </Text>
      </Card.Section>
      <Card.Section p={30}>
        <form onSubmit={registerForm.onSubmit((values) => handleSubmit(values))}>
          <Stack>
            {/* full name input */}
            <TextInput
              label={"Full Name"}
              required
              withAsterisk
              placeholder="John Doe"
              {...registerForm.getInputProps("fullName")}
            />

            {/* email input */}
            <TextInput
              label={"Email"}
              required
              withAsterisk
              placeholder="devid@email.com"
              {...registerForm.getInputProps("email")}
            />

            {/* password input */}
            <PasswordInput
              label={"Password"}
              required
              withAsterisk
              {...registerForm.getInputProps("password")}
            />

            {/* register button */}
            <Button
              fullWidth
              loading={isLoading}
              loaderPosition="center"
              type="submit"
              color="red"
            >
              Register
            </Button>
          </Stack>
        </form>
      </Card.Section>
    </Card>
  );
};

export default AdminRegisterForm;
