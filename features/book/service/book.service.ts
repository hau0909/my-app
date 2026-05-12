import { getCountById, getUser } from "../repository/task.repository";

export const enforceTaskLimitRule = (userId: string) => {
  const count = getCountById(userId);

  if (!count as boolean) return false;

  if ((count as number) > 0) return true;
  else return false;
};

export const freemium = () => {
  const user = getUser();
  const limit = 10;
  const view = ["home", "detail"];

  if (!user || user.tier !== "free") return false;

  return { limit, view };
};

export const premium = () => {
  const user = getUser();
  const limit = 100;
  const view = ["home", "detail", "order", "pay"];
  if (!user || user.tier !== "premium") return false;

  return { limit, view };
};
