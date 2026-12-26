export type LinkItem = {
  id: string;
  label: string;
  url: string;
  icon: string;
};

export type Profile = {
  name: string;
  bio: string;
  avatarUrl: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "장세정",
  bio: "부동산신탁 전문가",
  avatarUrl: "/avatar-placeholder.svg",
  links: [
    { id: "github", label: "GitHub", url: "#", icon: "🐙" },
    { id: "linkedin", label: "LinkedIn", url: "#", icon: "💼" },
    { id: "blog", label: "Blog", url: "#", icon: "✍️" },
  ],
};
