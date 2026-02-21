export interface MockUser {
  id: string;
  username: string;
  password: string;
  name: string;
}

export const mockUsers: MockUser[] = [
  {
    id: "1",
    username: "admin",
    password: "1234",
    name: "ادمین سیستم",
  },
  {
    id: "2",
    username: "user",
    password: "1234",
    name: "کاربر عادی",
  },
];
