// ---------- 1. PRIMITIVE TYPES (7) ----------
// String → username, bio, caption
let username = "rohan.codes";
let bio = "Full-stack dev | Trainer";
// Number → followers, likes (integers and decimals are both "number")
let followers = 12500;
let engagementRate = 4.7;
// BigInt → huge counts beyond Number.MAX_SAFE_INTEGER (2^53 - 1)
let totalPlatformViews = 98765432109876543210n;
// Boolean → verified badge, private account
let isVerified = true;
let isPrivate = false;
// Undefined → declared but not assigned (location not tagged yet)
let location;
// Null → intentionally empty (profile picture removed)
let profilePic = null;
// Symbol → unique ID, never equal to another Symbol
let postId = Symbol("post");
let anotherPostId = Symbol("post");
// ---------- 2. NON-PRIMITIVE TYPE: OBJECT ----------
// Object → complete user profile
const profile = {
username: username,
bio: bio,
followers: followers,
isVerified: isVerified,
profilePic: profilePic,
};

console.log(profile) 