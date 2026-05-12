import { getAllBooks } from "../repository/task.repository";
import { enforceTaskLimitRule, premium } from "../service/book.service";
import { validateCreateTaskInput } from "../validator/book.schema";

export const handdleGetAllBook = () => {
  // validate
  const isValidated = validateCreateTaskInput(true);

  // check business logic
  const isChecked = enforceTaskLimitRule("1");

  if (isValidated && isChecked) {
    const result = getAllBooks();

    return Response.json(result);
  } else return Response.json({ status: false });
};

export const order = () => {
  const result = premium();
  return Response.json(result);
};
