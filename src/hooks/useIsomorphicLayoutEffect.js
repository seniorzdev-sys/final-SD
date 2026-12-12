import { useEffect, useLayoutEffect } from "react";

// useLayoutEffect on the client (runs before paint), no-op warning-free on the server.
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
