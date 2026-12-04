"use client";

import React from "react";
import { DOKKAI_N3_DATA } from "@/data/tier-n3";
import { DokkaiStudioView } from "@/components/reading/DokkaiStudioView";

export default function DokkaiN3Page() {
  return (
    <DokkaiStudioView
      title="Bacaan Dokkai N3 (Tap-to-Peek)"
      backHref="/n3"
      passages={DOKKAI_N3_DATA}
    />
  );
}
