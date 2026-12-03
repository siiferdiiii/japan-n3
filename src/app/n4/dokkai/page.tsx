"use client";

import React from "react";
import { DOKKAI_N4_DATA } from "@/data/tier-n4";
import { DokkaiStudioView } from "@/components/reading/DokkaiStudioView";

export default function DokkaiN4Page() {
  return (
    <DokkaiStudioView
      title="Bacaan Dokkai N4 (Tap-to-Peek)"
      backHref="/n4"
      passages={DOKKAI_N4_DATA}
    />
  );
}
