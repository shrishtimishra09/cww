import { updateDoc, doc } from "firebase/firestore";
import { auth, db } from "../pages/firebase";
import { badges } from "../data/achievements";

// Utility function to check and assign badges based on activity
export const checkAndAwardBadges = async (userData) => {
  const newBadges = { ...userData.badges };

  // Badge: First Chat
  if (userData.chatCount >= 1 && !newBadges.firstChat) {
    newBadges.firstChat = true;
  }

  // Badge: Curious Soul
  if (userData.chatCount >= 50 && !newBadges.curiousSoul) {
    newBadges.curiousSoul = true;
  }

  // Badge: Historian
  const uniqueWarriors = new Set(userData.warriorsChatted || []);
  if (uniqueWarriors.size === 7 && !newBadges.historian) {
    newBadges.historian = true;
  }

  // Update Firestore if any badge was awarded
  await updateDoc(doc(db, "users", auth.currentUser.uid), {
    badges: newBadges,
  });
};
