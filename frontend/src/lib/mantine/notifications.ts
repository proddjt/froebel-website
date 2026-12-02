import { NotificationData, notifications } from "@mantine/notifications";

type NotificationProps = {
  message: string;
  title?: string;
  props?: Partial<NotificationData>;
};

export const showConfirm = (props: NotificationProps) =>
  notifications.show({
    title: props.title || "Successo",
    message: props.message,
    color: "green",
    ...props.props,
  });

export const showInfo = (props: NotificationProps) =>
  notifications.show({
    title: props.title || "Info",
    message: props.message,
    color: "blue",
    ...props.props,
  });

export const showError = (props: NotificationProps) =>
  notifications.show({
    title: props.title || "Errore",
    message: props.message,
    color: "red",
    ...props.props,
  });

export const showAlert = (props: NotificationProps) =>
  notifications.show({
    title: props.title || "Attenzione",
    message: props.message,
    color: "yellow",
    ...props.props,
  });
