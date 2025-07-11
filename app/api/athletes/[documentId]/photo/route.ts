import { type NextRequest, NextResponse } from "next/server"
import { Readable } from "stream"
import { File as FormDataFile, FormData as NodeFormData } from "formdata-node"
import { FormDataEncoder } from "form-data-encoder"
import fetch from "node-fetch"

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN

export async function POST(request: NextRequest, { params }: { params: { documentId: string } }) {
  const { documentId } = params

  try {
    const formData = await request.formData()
    const file = formData.get("profilePhoto")

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ error: "Invalid file" }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    // Step 1: Upload to Strapi's media library
    const uploadFd = new NodeFormData()
    uploadFd.set(
      "files",
      new FormDataFile([buffer], (file as File).name, {
        type: file.type,
      })
    )

    const encoder = new FormDataEncoder(uploadFd)
    const uploadStream = Readable.from(encoder.encode())

    const uploadRes = await fetch(`${STRAPI_URL}/api/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        ...encoder.headers,
      },
      body: uploadStream,
    })

    if (!uploadRes.ok) {
      const text = await uploadRes.text()
      console.error("❌ Upload to /upload failed:", text)
      return NextResponse.json({ error: "Image upload failed", detail: text }, { status: uploadRes.status })
    }

    const uploaded = await uploadRes.json()
    const uploadedFileId = uploaded?.[0]?.id

    if (!uploadedFileId) {
      return NextResponse.json({ error: "No file ID returned from upload" }, { status: 500 })
    }

    // Step 2: Link image to athlete document
    const updateRes = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          profilePhoto: uploadedFileId,
        },
      }),
    })

    if (!updateRes.ok) {
      const text = await updateRes.text()
      console.error("❌ Failed to link image to athlete:", text)
      return NextResponse.json({ error: "Linking image failed", detail: text }, { status: updateRes.status })
    }

    const result = await updateRes.json()
    const photoUrl = result?.data?.attributes?.profilePhoto?.data?.attributes?.url
    const fullPhotoUrl = photoUrl ? `${STRAPI_URL}${photoUrl}` : null

    return NextResponse.json({
      success: true,
      photoUrl: fullPhotoUrl,
      data: result.data,
    })
  } catch (error) {
    console.error("💥 Unexpected server error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
