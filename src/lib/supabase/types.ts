export type Profile = {
  id: string;
  username: string | null;
  avatar_url: string | null;
  bio: string;
  timezone: string;
  created_at: string | null;
  updated_at: string;
};

export type Group = {
  id: string;
  name: string;
  description: string;
  photo_url: string | null;
  created_by: string;
  created_at: string;
};

export type GroupMember = {
  group_id: string;
  user_id: string;
  role: "admin" | "member";
  joined_at: string;
};

export type GroupInvite = {
  id: string;
  group_id: string;
  token: string;
  created_by: string;
  created_at: string;
  revoked_at: string | null;
};

export type Habit = {
  id: string;
  group_id: string;
  name: string;
  icon: string | null;
  description: string;
  created_at: string;
};

export type PersonalGoal = {
  id: string;
  user_id: string;
  habit_id: string;
  goal_type: "frequency" | "streak";
  target_value: number;
  created_at: string;
};

export type Post = {
  id: string;
  user_id: string;
  group_id: string;
  habit_id: string;
  note: string;
  photo_url: string | null;
  day_bucket: string;
  created_at: string;
};

export type Rating = {
  id: string;
  post_id: string;
  user_id: string;
  stars: 1 | 2 | 3 | 4 | 5;
  created_at: string;
};

export type Reply = {
  id: string;
  post_id: string;
  user_id: string;
  body: string;
  created_at: string;
};

export type NotificationPref = {
  user_id: string;
  key: string;
  enabled: boolean;
};
