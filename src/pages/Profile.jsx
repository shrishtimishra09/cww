import ProfileBadges from "../components/ProfileBadges";
import { useEffect, useState } from "react";
import { auth, db } from "../pages/firebase";
import { doc, getDoc } from "firebase/firestore";

const Profile = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const loadUserData = async () => {
      const docRef = doc(db, "users", auth.currentUser.uid);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        setUserData(snapshot.data());
      }
    };

    loadUserData();
  }, []);

  if (!userData) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🏆 Your Achievements</h1>
      <ProfileBadges userBadges={userData.badges} />
    </div>
  );
};

export default Profile;
