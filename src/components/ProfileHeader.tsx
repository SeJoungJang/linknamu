import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="h-32 w-32 overflow-hidden rounded-full shadow-[0_12px_30px_-8px_rgba(120,70,30,0.35)] ring-4 ring-white/70 dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.5)] dark:ring-white/10">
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
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-2xl font-bold tracking-tight">{profile.name}</h1>
        <p className="max-w-xs text-base leading-relaxed text-muted">
          {profile.bio}
        </p>
      </div>
    </div>
  );
}
