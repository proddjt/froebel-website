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
    <form onSubmit={form.onSubmit(handleSubmit)} style={{ width: "100%" }}>
      <Stack mt="md">
        <TextInput
          withAsterisk
          label="Email"
          placeholder="your@email.com"
          autoComplete="username"
          key={form.key("email")}
          {...form.getInputProps("email")}
          w="100%"
        />

        <PasswordInput
          withAsterisk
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
