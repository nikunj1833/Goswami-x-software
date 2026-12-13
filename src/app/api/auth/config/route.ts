import { NextResponse } from "next/server";
import { getFirebaseRuntimeClientConfig } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = getFirebaseRuntimeClientConfig();

  if (!config) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Firebase Web Auth is missing NEXT_PUBLIC_FIREBASE_API_KEY or NEXT_PUBLIC_FIREBASE_PROJECT_ID on the server.",
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store, max-age=0" },
      }
    );
  }

  // Strictly public Firebase Web SDK configuration — never Admin/server secrets
  return NextResponse.json(
    {
      configured: true,
      config: {
        apiKey: config.apiKey,
        authDomain: config.authDomain,
        projectId: config.projectId,
        storageBucket: config.storageBucket,
        messagingSenderId: config.messagingSenderId,
        appId: config.appId,
      },
    },
    {
      status: 200,
      headers: { "Cache-Control": "public, max-age=300" },
    }
  );
}
