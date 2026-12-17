"use client";

import { createAuthClient } from "better-auth/react";

/** Browser-side auth calls. Same origin, so no baseURL is needed. */
export const authClient = createAuthClient();
