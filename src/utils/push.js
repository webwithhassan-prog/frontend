import api from "../services/api";

// pushManager.subscribe() needs the VAPID public key as a raw Uint8Array,
// not the base64url string it's distributed as.
const urlBase64ToUint8Array = (base64String) => {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
};

export const getPushStatus = () => {
  if (
    !("Notification" in window) ||
    !("serviceWorker" in navigator) ||
    !import.meta.env.VITE_VAPID_PUBLIC_KEY
  ) {
    return "unsupported";
  }
  return Notification.permission; // "default" | "granted" | "denied"
};

// navigator.serviceWorker.ready never settles when the worker failed to
// install (a dropped connection while the page loaded, say), which left the
// notification buttons busy forever. Install it now if it's missing — that
// fails with an error the page can show — and don't wait without a limit.
const getRegistration = async () => {
  if (!(await navigator.serviceWorker.getRegistration())) {
    await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  }
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(
      () => reject(new Error("Notifications took too long to start")),
      15000,
    );
  });
  return Promise.race([navigator.serviceWorker.ready, timeout]).finally(() =>
    clearTimeout(timer),
  );
};

export const subscribeToPush = async (clientId) => {
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return permission;

  const registration = await getRegistration();
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(
      import.meta.env.VITE_VAPID_PUBLIC_KEY,
    ),
  });

  await api.post(`/clients/${clientId}/push-subscription`, {
    subscription: subscription.toJSON(),
  });
  return "granted";
};

export const unsubscribeFromPush = async (clientId) => {
  const registration = await getRegistration();
  const subscription = await registration.pushManager.getSubscription();
  if (!subscription) return;

  await subscription.unsubscribe();
  await api.delete(`/clients/${clientId}/push-subscription`, {
    data: { endpoint: subscription.endpoint },
  });
};
