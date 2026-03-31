import { cache } from "react";
import { auth } from "@/core/auth/config";

export const getCurrentSession = cache(async () => auth());
