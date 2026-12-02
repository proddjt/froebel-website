import { showConfirm, showError } from "../mantine/notifications";

type ReturnType<T> =
  | {
      data: T;
      error: undefined | null;
    }
  | { data: undefined | null; error: string };

type Options = {
  /** Shown as a green notification when the mutation succeeds. */
  successMessage?: string;
};

function useMutation<TData, TVariables = void>(
  fn: (variables: TVariables) => Promise<ReturnType<TData>>,
  options: Options = {},
) {
  async function mutate(variables: TVariables): Promise<TData | null | undefined> {
    const { data, error } = await fn(variables);

    if (error) {
      showError({ message: error });
      throw new Error(error);
    }

    if (options.successMessage) {
      showConfirm({ message: options.successMessage });
    }

    return data;
  }

  return mutate;
}

export { useMutation };
