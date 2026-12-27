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
  bio: "부동산신탁 전문가 : 요즘에는 AI 업무효율화에 관심이 많아요",
  avatarUrl: "/profile.jpg",
  links: [
    { id: "github", label: "GitHub", url: "https://github.com/SeJoungJang", icon: "🐙" },
    { id: "blog", label: "Blog", url: "#", icon: "✍️" },
    { id: "email", label: "Email", url: "mailto:sjjang@reitpia.com", icon: "📧" },
  ],
};
