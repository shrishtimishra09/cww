import { badges } from "../data/achievements";

const ProfileBadges = ({ userBadges }) => (
  <div className="grid grid-cols-2 gap-4 mt-4">
    {Object.entries(badges).map(([key, badge]) => (
      <div
        key={key}
        className={`p-4 rounded-xl text-center shadow ${
          userBadges?.[key] ? "bg-green-100" : "bg-gray-200"
        }`}
      >
        <div className="text-2xl">{badge.emoji}</div>
        <div className="font-bold">{badge.name}</div>
        <div className="text-sm">{badge.description}</div>
      </div>
    ))}
  </div>
);

export default ProfileBadges;
