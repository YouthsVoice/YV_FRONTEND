
import { NextRequest, NextResponse } from "next/server";
import { getUploadAuthParams } from "@imagekit/next/server";

export async function GET(request: NextRequest) {


  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY || "public_B1gc543q+jOLgEMrGX+3jSLHhdc="
  const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY ||"private_aIztHgH7NhFSU90fJN4NWth3xyA=";

  if (!privateKey || !publicKey) {
    return NextResponse.json(
      { error: "ImageKit environment variables are missing." },
      { status: 500 }
    );
  }

  try {
    const { token, expire, signature } = getUploadAuthParams({
      privateKey,
      publicKey,
    });

    return NextResponse.json({
      token,
      expire,
      signature,
      publicKey,
    });
  } catch (error) {
    console.error("ImageKit authentication error:", error);

    return NextResponse.json(
      { error: "Could not generate upload credentials." },
      { status: 500 }
    );
  }
}
