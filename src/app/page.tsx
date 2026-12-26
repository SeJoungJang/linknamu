import DarkModeToggle from "@/components/DarkModeToggle";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-background px-4 py-10 sm:py-16">
      <main className="relative flex w-full max-w-md flex-col items-center gap-8 rounded-3xl border border-border bg-background px-6 py-10 sm:px-8">
        <div className="absolute right-6 top-6">
          <DarkModeToggle />
        </div>
        <ProfileHeader profile={profile} />
        <LinkList links={profile.links} />
      </main>
    </div>
  );
}
