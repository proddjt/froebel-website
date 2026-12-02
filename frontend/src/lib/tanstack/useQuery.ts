import { showError } from "../mantine/notifications";

type ReturnType<T> =
  | {
      data: T;
      error: undefined | null;
    }
  | { data: undefined | null; error: string };

function useQuery<T>(fn: () => Promise<ReturnType<T>>) {
  async function retrieve(): Promise<T | null | undefined> {
    const { data, error } = await fn();

    if (error) {
      showError({ message: error });
      return null;
    }

    return data;
  }

  return retrieve;
}

export { useQuery };
