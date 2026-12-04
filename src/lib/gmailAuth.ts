import { getApp, getApps, initializeApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User
} from 'firebase/auth'
import firebaseConfig from '@/firebase-applet-config.json'

const TOKEN_STORAGE_KEY = 'portfolio_gmail_access_token'
const GMAIL_SEND_SCOPE = 'https://www.googleapis.com/auth/gmail.send'

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
const auth = getAuth(app)

let memoryAccessToken: string | null = null

function readStoredToken(): string | null {
  if (memoryAccessToken) return memoryAccessToken
  try {
    const stored = window.sessionStorage.getItem(TOKEN_STORAGE_KEY)
    if (stored) {
      memoryAccessToken = stored
      return stored
    }
  } catch {
    // Ignore storage access failures in restricted iframes
  }
  return null
}

function writeStoredToken(token: string | null): void {
  memoryAccessToken = token
  try {
    if (token) {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY)
    }
  } catch {
    // Ignore storage access failures
  }
}

export function getAccessToken(): string | null {
  return readStoredToken()
}

export function initAuth(
  onAuthenticated: (user: User, token: string) => void,
  onUnauthenticated: (user: User | null) => void
): () => void {
  return onAuthStateChanged(auth, (user) => {
    const token = readStoredToken()
    if (user && token) {
      onAuthenticated(user, token)
    } else {
      onUnauthenticated(user)
    }
  })
}

export async function googleSignIn(): Promise<{ user: User; accessToken: string | null }> {
  const provider = new GoogleAuthProvider()
  provider.addScope(GMAIL_SEND_SCOPE)
  provider.setCustomParameters({
    prompt: 'consent select_account'
  })

  const result = await signInWithPopup(auth, provider)
  const credential = GoogleAuthProvider.credentialFromResult(result)
  const accessToken = credential?.accessToken ?? null

  writeStoredToken(accessToken)

  return {
    user: result.user,
    accessToken
  }
}

export async function logout(): Promise<void> {
  writeStoredToken(null)
  await signOut(auth)
}

function encodeBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

export interface SendGmailMessageParams {
  accessToken: string
  to: string
  fromEmail: string
  senderName: string
  contactEmail: string
  subject: string
  message: string
}

export async function sendGmailMessage({
  accessToken,
  to,
  fromEmail,
  senderName,
  contactEmail,
  subject,
  message
}: SendGmailMessageParams): Promise<void> {
  const safeName = sanitizeHeaderValue(senderName).replace(/"/g, '')
  const safeFrom = sanitizeHeaderValue(fromEmail)
  const safeReplyTo = sanitizeHeaderValue(contactEmail)
  const safeTo = sanitizeHeaderValue(to)
  const safeSubject = sanitizeHeaderValue(subject)

  const body = [
    message.trim(),
    '',
    `— Sent from portfolio by ${safeName} (${safeReplyTo})`
  ].join('\n')

  const rawMime = [
    `From: "${safeName}" <${safeFrom}>`,
    `To: ${safeTo}`,
    `Reply-To: ${safeReplyTo}`,
    `Subject: ${safeSubject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    '',
    body
  ].join('\r\n')

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      raw: encodeBase64Url(rawMime)
    })
  })

  if (!response.ok) {
    let errorMessage = `Gmail API returned ${response.status}`
    try {
      const data = (await response.json()) as { error?: { message?: string } }
      if (data?.error?.message) {
        errorMessage = data.error.message
      }
    } catch {
      // Ignore parse failure
    }
    const err = new Error(errorMessage) as Error & { status?: number }
    err.status = response.status
    throw err
  }
}
