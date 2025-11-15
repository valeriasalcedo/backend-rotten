import { userSchema } from "./schemas/userSchema.js";
import { Validation } from "../../security/validation/Validation.js";

export const validateUser  = new Validation(userSchema)