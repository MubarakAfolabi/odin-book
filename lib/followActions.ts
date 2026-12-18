export async function sendFollowRequest(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/people/${id}/follow`, {
      method: "POST",
      credentials: "include",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function unfollow(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/people/${id}/follow`, {
      method: "DELETE",
      credentials: "include",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function acceptRequest(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/people/requests/${id}/accept`, {
      method: "POST",
      credentials: "include",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function declineRequest(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/people/requests/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    return res.ok;
  } catch {
    return false;
  }
}
