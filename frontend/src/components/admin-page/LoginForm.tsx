"use client";

import { Button, PasswordInput, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

export default function LoginForm() {
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Email non valida"),
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log(values);
  };

  const disableSubmit = form.values.email === "" || form.values.password === "";

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack w={300} mt="md">
        <TextInput
          withAsterisk
          label="Email"
          placeholder="your@email.com"
          key={form.key("email")}
          {...form.getInputProps("email")}
          w="100%"
        />

        <PasswordInput
          withAsterisk
          label="Password"
          placeholder="La tua password"
          key={form.key("password")}
          {...form.getInputProps("password")}
          w="100%"
        />

        <Button type="submit" disabled={disableSubmit}>
          Accedi
        </Button>
      </Stack>
    </form>
  );
}
