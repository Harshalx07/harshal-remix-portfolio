"use client";

import dynamic from "next/dynamic";

const NetworkScene = dynamic(() => import("./NetworkScene"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-0 bg-black" aria-hidden="true" />
  ),
});

export default function SceneBackground() {
  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <NetworkScene />
    </div>
  );
}
