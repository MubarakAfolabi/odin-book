import EditProfileForm from "@/components/profile/EditProfileForm";
import { getUser } from "@/lib/auth";
import { getUserProfile } from "@/lib/userProfile";
import { redirect } from "next/navigation";

export default async function EditProfilePage() {
  const user = await getUser();
  if (!user) redirect("/login");
  const userProfile = await getUserProfile(user.username);
  if (!userProfile) redirect("/login");

  return (
    <EditProfileForm
      profile={{
        firstname: userProfile.firstname,
        lastname: userProfile.lastname,
        username: userProfile.username,
        bio: userProfile?.bio ?? "",
        accent: userProfile?.accent ?? "#A78BFA",
        color: userProfile.color,
        avatar: userProfile.avatar,
      }}
    />
  );
}
