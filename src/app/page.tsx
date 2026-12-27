import DarkModeToggle from "@/components/DarkModeToggle";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center px-5 py-14 sm:py-20">
      <main className="relative flex w-full max-w-md flex-col items-center gap-10 sm:gap-12">
        <div className="absolute right-0 top-0">
          <DarkModeToggle />
        </div>
        <ProfileHeader profile={profile} />
        <LinkList links={profile.links} />
      </main>
    </div>
  );
}
