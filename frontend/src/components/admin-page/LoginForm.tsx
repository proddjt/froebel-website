"use client";

import { Button, PasswordInput, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useSearchParams } from "next/navigation";
import useMutationLogin from "@/data/mutations/auth/useMutationLogin";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const login = useMutationLogin();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Email non valida"),
      password: (value) => (value ? null : "Inserisci la password"),
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    login.mutate({ ...values, redirect: searchParams.get("next") });
  };

  return (
    <form noValidate onSubmit={form.onSubmit(handleSubmit)} style={{ width: "100%" }}>
      <Stack mt="md">
        <TextInput
          required
          label="Email"
          placeholder="nome@esempio.it"
          type="email"
          autoComplete="username"
          key={form.key("email")}
          {...form.getInputProps("email")}
          w="100%"
        />

        <PasswordInput
          required
          visibilityToggleButtonProps={{ "aria-label": "Mostra o nascondi la password" }}
          label="Password"
          placeholder="La tua password"
          autoComplete="current-password"
          key={form.key("password")}
          {...form.getInputProps("password")}
          w="100%"
        />

        <Button type="submit" loading={login.isPending}>
          Accedi
        </Button>
      </Stack>
    </form>
  );
}
