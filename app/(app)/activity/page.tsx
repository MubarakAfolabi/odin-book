import ActivityList from "@/components/activity/ActivityList";
import FollowRequests from "@/components/activity/FollowRequests";
import { getFollowRequests } from "@/lib/people";
import { getNotifications } from "@/lib/notifications";

export default async function ActivityPage() {
  const [requests, notifications] = await Promise.all([
    getFollowRequests(),
    getNotifications(),
  ]);

  return (
    <div className="flex flex-col gap-4 mx-auto max-w-300 py-4 px-4">
      <h1 className="text-3xl mb-2">Activity</h1>
      <FollowRequests initial={requests} />
      <ActivityList initial={notifications} />
    </div>
  );
}
