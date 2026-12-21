export async function markAllRead(): Promise<boolean> {
  try {
    const res = await fetch("/api/notifications/read", {
      method: "POST",
      credentials: "include",
    });
    return res.ok;
  } catch {
    return false;
  }
}
