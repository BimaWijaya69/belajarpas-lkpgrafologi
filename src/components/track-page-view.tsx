"use client";

import { useEffect } from "react";
import { track } from "@/lib/tracking";

export function TrackPageView() {
  useEffect(() => {
    track("PageView");
  }, []);

  return null;
}
