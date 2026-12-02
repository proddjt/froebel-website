import { useMutation as useTanstackMutation } from "@tanstack/react-query";

import { loginStaff } from "@/data/actions/admin/auth";
import { useMutation } from "@/lib/tanstack/useMutation";

type LoginVariables = { email: string; password: string; redirect: string | null };

export default function useMutationLogin() {
  const mutationFn = useMutation(({ email, password, redirect }: LoginVariables) =>
    loginStaff(email, password, redirect),
  );

  return useTanstackMutation({
    mutationFn,
    onSuccess: (redirectTo) => {
      if (redirectTo) window.location.assign(redirectTo);
    },
  });
}
