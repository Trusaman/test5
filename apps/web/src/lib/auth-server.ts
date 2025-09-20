import { createAuth } from "@test5/backend/convex/auth";
import { setupFetchClient } from "@convex-dev/better-auth/react-start";
import { getCookie } from "@tanstack/react-start/server";

export const { fetchQuery, fetchMutation, fetchAction } = setupFetchClient(
    createAuth,
    getCookie
);
