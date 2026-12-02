// Video seedha Cloudinary par upload hoti hai (signed upload).
// Backend sirf signature deta hai, isliye Vercel ki body size limit lagu nahi hoti.
const BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://bholajeefabrics-backend.vercel.app').replace(/\/$/, '')

export const MAX_VIDEO_MB = 100

export type UploadedVideo = { url: string; publicId: string }

export async function uploadVideo(file: File, type: 'product' | 'slider'): Promise<UploadedVideo> {
  if (!file.type.startsWith('video/')) throw new Error('Sirf video file chunein')
  if (file.size > MAX_VIDEO_MB * 1024 * 1024) throw new Error(`Video ${MAX_VIDEO_MB}MB se chhoti honi chahiye`)

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : ''

  const sigRes = await fetch(`${BASE_URL}/api/upload-signature`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ type }),
  })
  const sigData = await sigRes.json()
  if (!sigRes.ok) throw new Error(sigData.message || 'Upload signature nahi mili')
  const sig = sigData.data ?? sigData

  const form = new FormData()
  form.append('file', file)
  form.append('api_key', sig.apiKey)
  form.append('timestamp', String(sig.timestamp))
  form.append('signature', sig.signature)
  form.append('folder', sig.folder)

  const up = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/video/upload`, {
    method: 'POST',
    body: form,
  })
  const upData = await up.json()
  if (!up.ok || !upData.secure_url) throw new Error(upData?.error?.message || 'Video upload nahi ho saki')

  return { url: upData.secure_url, publicId: upData.public_id }
}
