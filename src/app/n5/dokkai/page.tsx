"use client";

import React from "react";
import { DOKKAI_N5_PASSAGES } from "@/data/n5/dokkai-n5";
import { DokkaiStudioView } from "@/components/reading/DokkaiStudioView";

export default function DokkaiN5Page() {
  return (
    <DokkaiStudioView
      title="Pemahaman Bacaan (Dokkai N5)"
      backHref="/n5"
      passages={DOKKAI_N5_PASSAGES}
    />
  );
}
