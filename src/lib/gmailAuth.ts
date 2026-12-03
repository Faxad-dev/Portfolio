import { getApps, initializeApp } from 'firebase/app'
import { GoogleAuthProvider, getAuth, onAuthStateChanged, signInWithPopup } from 'firebase/auth'
import type { User } from 'firebase/auth'
import firebaseConfig from '../../firebase-applet-config.json'

export const SCOPES = ['https://www.googleapis.com/auth/gmail.send'] as const

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig)
export const auth = getAuth(app)

const provider = new GoogleAuthProvider()
for (const scope of SCOPES) {
  provider.addScope(scope)
}
provider.setCustomParameters({ prompt: 'select_account' })

let isSigningIn = false
let cachedAccessToken: string | null = null

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: (user: User | null) => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken)
      return
    }
    if (!user) {
      cachedAccessToken = null
    }
    if (!isSigningIn) {
      onAuthFailure?.(user)
    }
  })
}

export const googleSignIn = async (): Promise<{ user: User; accessToken: string }> => {
  try {
    isSigningIn = true
    const result = await signInWithPopup(auth, provider)
    const credential = GoogleAuthProvider.credentialFromResult(result)
    if (!credential?.accessToken) {
      throw new Error('Could not obtain Gmail send permission. Please approve Gmail access when signing in.')
    }
    cachedAccessToken = credential.accessToken
    return { user: result.user, accessToken: cachedAccessToken }
  } finally {
    isSigningIn = false
  }
}

export const getAccessToken = (): string | null => cachedAccessToken

export const logout = async () => {
  cachedAccessToken = null
  await auth.signOut()
}

const stripHeaderBreaks = (value: string) => value.replace(/[\r\n]+/g, ' ').trim()

function encodeBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function encodeMimeHeader(value: string): string {
  const clean = stripHeaderBreaks(value)
  if (/^[\x20-\x7E]*$/.test(clean)) return clean
  const bytes = new TextEncoder().encode(clean)
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return `=?UTF-8?B?${btoa(binary)}?=`
}

export interface SendGmailParams {
  accessToken: string
  to: string
  fromEmail: string
  senderName: string
  contactEmail: string
  subject: string
  message: string
}

export async function sendGmailMessage(params: SendGmailParams): Promise<{ id?: string }> {
  const safeTo = stripHeaderBreaks(params.to)
  const safeFrom = stripHeaderBreaks(params.fromEmail)
  const safeContactEmail = stripHeaderBreaks(params.contactEmail)
  const safeName = stripHeaderBreaks(params.senderName)
  const safeSubject = stripHeaderBreaks(params.subject) || `Portfolio Collaboration from ${safeName}`

  const mimeLines = [
    `From: ${encodeMimeHeader(safeName)} <${safeFrom}>`,
    `To: ${safeTo}`,
    `Reply-To: ${safeContactEmail}`,
    `Subject: ${encodeMimeHeader(safeSubject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    `New collaboration message from your portfolio`,
    '',
    `Name: ${safeName}`,
    `Entered Email: ${safeContactEmail}`,
    `Signed-in Gmail: ${safeFrom}`,
    '',
    'Message:',
    params.message.trim()
  ]

  const raw = encodeBase64Url(mimeLines.join('\r\n'))

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ raw })
  })

  if (!response.ok) {
    const errPayload = (await response.json().catch(() => null)) as { error?: { message?: string; status?: string } } | null
    const detail = errPayload?.error?.message || `Gmail send failed (${response.status})`
    const err = new Error(detail) as Error & { status?: number }
    err.status = response.status
    throw err
  }

  return (await response.json().catch(() => ({}))) as { id?: string }
}
