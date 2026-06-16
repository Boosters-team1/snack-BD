export const inviteMockData = [
  {
    id: "invite-1",
    email: "newuser1@example.com",
    name: "김신입",
    invitedById: "user-1", // 최고관리자가 초대
    expiresAt: new Date("2026-04-20"), // 7일 후 만료
    isUsed: false,
    role: "USER",
  },
  {
    id: "invite-2",
    email: "newuser2@example.com",
    name: "박사원",
    invitedById: "user-2", // 관리자가 초대
    expiresAt: new Date("2026-04-20"), // 5일 후 만료
    isUsed: false,
    role: "USER",
  },
  {
    id: "invite-3",
    email: "newadmin@example.com",
    name: "관리일",
    invitedById: "user-1", // 최고관리자가 관리자로 초대
    expiresAt: new Date("2026-04-20"), // 10일 후 만료
    isUsed: false,
    role: "ADMIN",
  },

  // validation 테스트용
  // 1. 이미 가입된 유저
  {
    id: "invite-4",
    email: "user4@example.com",
    name: "유저사",
    invitedById: "user-1",
    expiresAt: new Date("2026-05-14"), // 만료는 아직 안됨
    isUsed: true, // 이미 사용됨
    role: "USER",
  },

  // 2. 만료된 초대
  {
    id: "invite-5",
    email: "expireduser@example.com",
    name: "만료된초대",
    invitedById: "user-2",
    expiresAt: new Date("2026-01-30"), // 이미 만료됨
    isUsed: false,
    role: "USER",
  },
];
