import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="h-32 w-32 overflow-hidden rounded-full">
        <Image
          src={profile.avatarUrl}
          alt={`${profile.name} 프로필 사진`}
          width={128}
          height={128}
          className="h-full w-full object-cover"
          unoptimized
          priority
        />
      </div>
      <h1 className="text-xl font-bold">{profile.name}</h1>
      <p className="text-base text-muted">{profile.bio}</p>
    </div>
  );
}
