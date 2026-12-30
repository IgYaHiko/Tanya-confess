import { redirect } from "next/navigation";

import AdminGuard from "@/components/admin/AdminGuard";
import AdminHeader from "@/components/admin/AdminHeader";
import AudioProgress from "@/components/admin/AudioProgress";

import { getAdminSession } from "@/lib/admin-auth";
import { getAdminDb } from "@/lib/firebase-admin";

async function AudioContent() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const db = getAdminDb();

  const snapshot = await db
    .collection("audioProgress")
    .orderBy("updatedAt", "desc")
    .limit(1)
    .get();

  const audio = snapshot.empty
    ? null
    : snapshot.docs[0].data();

  return (
    <>
      <AdminHeader
        title="Audio"
        description="Shared voice confession playback progress."
      />

      <div className="max-w-3xl">

        <AudioProgress
          currentTime={audio?.currentTime ?? 0}
          duration={audio?.duration ?? 0}
          completed={audio?.completed ?? false}
          status={audio?.status}
          updatedAt={
            audio?.updatedAt
              ?.toDate()
              .toISOString()
          }
        />

      </div>
    </>
  );
}

export default function AudioPage() {
  return (
    <AdminGuard>
      <AudioContent />
    </AdminGuard>
  );
}