import EditProfileForm from "@/components/profile/EditProfileForm";
import { getUser } from "@/lib/auth";
import { getUserProfile } from "@/lib/userProfile";

export default async function EditProfilePage() {
  const user = await getUser();
  const userProfile = await getUserProfile(user?.username);

  return (
    <EditProfileForm
      profile={{
        firstname: userProfile?.firstname,
        lastname: userProfile?.lastname,
        username: userProfile?.username,
        bio: userProfile?.bio ?? "",
        accent: userProfile?.accent ?? "#A78BFA",
      }}
    />
  );
}
