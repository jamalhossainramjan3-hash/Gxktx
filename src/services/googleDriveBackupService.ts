import { FirebaseError, getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const DRIVE_FILE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
export const BACKUP_FILENAME = 'vocab-backup.json';
export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
export const FIREBASE_AUTH_SETTINGS_URL = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`;

export interface DriveBackupFileInfo {
  id: string;
  name: string;
  modifiedTime: string;
  size?: string;
}

export interface DomainAuthCheckResult {
  authorized: boolean;
  hostname: string;
  authorizedDomains: string[];
  checkedRemotely: boolean;
}

export type GoogleAuthIssueKind =
  | 'unauthorized_domain'
  | 'popup_blocked_iframe'
  | 'popup_blocked'
  | 'popup_closed'
  | 'operation_not_allowed'
  | 'network_error'
  | 'storage_unsupported'
  | 'missing_drive_token'
  | 'redirect_pending'
  | 'unknown';

export interface ClassifiedGoogleAuthError {
  kind: GoogleAuthIssueKind;
  title: string;
  message: string;
  hostname: string;
  inIframe: boolean;
}

// OAuth access token kept strictly in memory only — never written to localStorage or sessionStorage.
let cachedAccessToken: string | null = null;
let isSigningIn = false;
let redirectResultPromise: Promise<{ user: User | null; accessToken: string | null; error: unknown }> | null = null;
let domainCheckCache: DomainAuthCheckResult | null = null;
const tokenListeners = new Set<() => void>();

function notifyTokenListeners() {
  tokenListeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // Ignore subscriber UI errors
    }
  });
}

function setCachedAccessToken(token: string | null) {
  if (cachedAccessToken !== token) {
    cachedAccessToken = token;
    notifyTokenListeners();
  } else {
    cachedAccessToken = token;
  }
}

function getFirebaseAuth() {
  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  auth.useDeviceLanguage();
  return auth;
}

function createGoogleDriveProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  provider.addScope(DRIVE_FILE_SCOPE);
  provider.setCustomParameters({
    prompt: 'select_account',
  });
  return provider;
}

export function isEmbeddedIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function isStandalonePWA(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const standaloneMedia = window.matchMedia?.('(display-mode: standalone)').matches;
    const iosStandalone = Boolean((navigator as { standalone?: boolean }).standalone);
    const androidWebApk = /Android/i.test(navigator.userAgent) && document.referrer.startsWith('android-app://');
    return Boolean(standaloneMedia || iosStandalone || androidWebApk);
  } catch {
    return false;
  }
}

export function isGoogleAuthInProgress(): boolean {
  return isSigningIn;
}

export function hasInMemoryDriveToken(): boolean {
  return Boolean(cachedAccessToken);
}

export function subscribeDriveTokenState(listener: () => void): () => void {
  tokenListeners.add(listener);
  return () => {
    tokenListeners.delete(listener);
  };
}

export async function waitForRedirectSignIn(): Promise<{
  user: User | null;
  accessToken: string | null;
  error: unknown;
}> {
  if (!redirectResultPromise) {
    redirectResultPromise = (async () => {
      try {
        const auth = getFirebaseAuth();
        const result = await getRedirectResult(auth);
        if (result) {
          const credential = GoogleAuthProvider.credentialFromResult(result);
          const token = credential?.accessToken || null;
          if (token) {
            setCachedAccessToken(token);
          }
          return { user: result.user, accessToken: token, error: null };
        }
        return { user: null, accessToken: null, error: null };
      } catch (err) {
        return { user: null, accessToken: null, error: err };
      }
    })();
  }
  return redirectResultPromise;
}

export function subscribeGoogleAuth(callback: (user: User | null) => void): () => void {
  const auth = getFirebaseAuth();
  void waitForRedirectSignIn();
  return onAuthStateChanged(auth, (user) => {
    if (!user) {
      setCachedAccessToken(null);
    }
    callback(user);
  });
}

function hostnameMatchesAuthorized(hostname: string, authorizedDomains: string[]): boolean {
  const normalized = hostname.toLowerCase();
  if (normalized === 'localhost' || normalized === '127.0.0.1' || normalized === '[::1]') {
    return true;
  }
  return authorizedDomains.some((entry) => {
    const d = entry.toLowerCase().trim();
    return d === normalized || normalized.endsWith(`.${d}`);
  });
}

export async function checkCurrentDomainAuthorization(): Promise<DomainAuthCheckResult> {
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
  if (domainCheckCache && domainCheckCache.hostname === hostname) {
    return domainCheckCache;
  }
  if (!hostname) {
    return { authorized: true, hostname: '', authorizedDomains: [], checkedRemotely: false };
  }

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/projects?key=${encodeURIComponent(firebaseConfig.apiKey)}`
    );
    if (!res.ok) {
      return { authorized: true, hostname, authorizedDomains: [], checkedRemotely: false };
    }
    const data = (await res.json()) as { authorizedDomains?: string[] };
    const authorizedDomains = Array.isArray(data.authorizedDomains) ? data.authorizedDomains : [];
    const authorized =
      authorizedDomains.length === 0 ? true : hostnameMatchesAuthorized(hostname, authorizedDomains);
    domainCheckCache = {
      authorized,
      hostname,
      authorizedDomains,
      checkedRemotely: true,
    };
    return domainCheckCache;
  } catch {
    // Offline or network restricted — do not false-fail
    return { authorized: true, hostname, authorizedDomains: [], checkedRemotely: false };
  }
}

export function clearDomainAuthCheckCache(): void {
  domainCheckCache = null;
}

export function classifyGoogleAuthError(err: unknown): ClassifiedGoogleAuthError {
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
  const inIframe = isEmbeddedIframe();
  const code =
    err instanceof FirebaseError
      ? err.code
      : typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code || '')
        : '';
  const rawMessage = err instanceof Error ? err.message : String(err || '');

  if (code === 'auth/unauthorized-domain' || rawMessage.includes('auth/unauthorized-domain')) {
    return {
      kind: 'unauthorized_domain',
      title: 'Domain Not Authorized for Google Sign-In',
      message: `This hosting domain (${hostname || 'current site'}) is not whitelisted in Firebase Authentication yet. Add "${hostname}" to Authorized domains in Firebase Console and try again immediately.`,
      hostname,
      inIframe,
    };
  }

  if (code === 'auth/popup-blocked') {
    return {
      kind: inIframe ? 'popup_blocked_iframe' : 'popup_blocked',
      title: 'Sign-In Popup Was Blocked',
      message: inIframe
        ? 'Your browser blocked the Google Sign-In popup inside this embedded preview. Allow popups for this site or open the app in a dedicated browser tab to sign in.'
        : 'Your browser blocked the Google Sign-In popup. Use Full-Page Redirect Sign-In below or allow popups for this site.',
      hostname,
      inIframe,
    };
  }

  if (code === 'auth/operation-not-supported-in-this-environment') {
    return {
      kind: inIframe ? 'popup_blocked_iframe' : 'popup_blocked',
      title: 'Popup Sign-In Not Supported Here',
      message: inIframe
        ? 'This embedded frame does not support Google Sign-In popups. Open the app in a full browser tab to connect Google.'
        : 'This browser view does not support popup sign-in. Use Full-Page Redirect Sign-In instead.',
      hostname,
      inIframe,
    };
  }

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return {
      kind: 'popup_closed',
      title: 'Sign-In Not Completed',
      message: isStandalonePWA()
        ? 'The Google Sign-In popup closed before completing. On installed apps / mobile Android PWAs, tap "Use Full-Page Sign-In" to sign in cleanly.'
        : 'The Google Sign-In window was closed before finishing. Click "Sign in with Google" to try again.',
      hostname,
      inIframe,
    };
  }

  if (code === 'auth/operation-not-allowed') {
    return {
      kind: 'operation_not_allowed',
      title: 'Google Provider Disabled',
      message:
        'Google Sign-In is disabled in Firebase Console for this project. Enable the Google sign-in provider in Authentication → Sign-in method.',
      hostname,
      inIframe,
    };
  }

  if (code === 'auth/network-request-failed') {
    return {
      kind: 'network_error',
      title: 'Network Connection Required',
      message:
        'Could not reach Google authentication servers. Check your internet connection and try again.',
      hostname,
      inIframe,
    };
  }

  if (code === 'auth/web-storage-unsupported') {
    return {
      kind: 'storage_unsupported',
      title: 'Browser Storage Blocked',
      message:
        'Cookies or site storage are disabled in your browser (for example in strict private browsing). Enable cookies/storage for Google Sign-In.',
      hostname,
      inIframe,
    };
  }

  if (code === 'missing-drive-token' || rawMessage.includes('Google Drive access permission')) {
    return {
      kind: 'missing_drive_token',
      title: 'Google Drive Permission Needed',
      message:
        'Your Google account signed in, but Google Drive file access permission was not granted. Please click Connect again and allow Google Drive access.',
      hostname,
      inIframe,
    };
  }

  return {
    kind: 'unknown',
    title: 'Google Sign-In Failed',
    message: rawMessage || 'Unable to connect your Google account right now.',
    hostname,
    inIframe,
  };
}

export type SignInOutcome =
  | { status: 'signed_in'; user: User; accessToken: string }
  | { status: 'redirecting' };

export async function signInWithGoogleDrive(options?: {
  forceRedirect?: boolean;
}): Promise<SignInOutcome> {
  if (isSigningIn) {
    throw Object.assign(new Error('Sign-in is already in progress.'), {
      code: 'auth/cancelled-popup-request',
    });
  }

  const auth = getFirebaseAuth();
  const provider = createGoogleDriveProvider();
  const inIframe = isEmbeddedIframe();

  isSigningIn = true;
  try {
    if (options?.forceRedirect && !inIframe) {
      await signInWithRedirect(auth, provider);
      return { status: 'redirecting' };
    }

    try {
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential?.accessToken;
      if (!token) {
        throw Object.assign(
          new Error('Google Drive access permission was not granted.'),
          { code: 'missing-drive-token' }
        );
      }
      setCachedAccessToken(token);
      return { status: 'signed_in', user: result.user, accessToken: token };
    } catch (popupErr) {
      const code = popupErr instanceof FirebaseError ? popupErr.code : '';
      const canFallbackToRedirect =
        !inIframe &&
        (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment');

      if (canFallbackToRedirect) {
        await signInWithRedirect(auth, provider);
        return { status: 'redirecting' };
      }

      throw popupErr;
    }
  } finally {
    isSigningIn = false;
  }
}

export async function signOutGoogleDrive(): Promise<void> {
  setCachedAccessToken(null);
  const auth = getFirebaseAuth();
  await signOut(auth);
}

async function getValidDriveAccessToken(): Promise<string> {
  if (cachedAccessToken) {
    return cachedAccessToken;
  }
  const outcome = await signInWithGoogleDrive();
  if (outcome.status === 'redirecting') {
    throw Object.assign(new Error('Redirecting to Google Sign-In...'), {
      code: 'redirect_pending',
    });
  }
  return outcome.accessToken;
}

async function driveFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const token = await getValidDriveAccessToken();
  const res = await fetch(url, {
    ...init,
    headers: {
      ...(init.headers || {}),
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 401) {
    // Access token expired; re-authenticate cleanly once in memory
    setCachedAccessToken(null);
    const fresh = await signInWithGoogleDrive();
    if (fresh.status === 'redirecting') {
      throw Object.assign(new Error('Redirecting to Google Sign-In...'), {
        code: 'redirect_pending',
      });
    }
    return fetch(url, {
      ...init,
      headers: {
        ...(init.headers || {}),
        Authorization: `Bearer ${fresh.accessToken}`,
      },
    });
  }

  return res;
}

export async function findDriveBackupFile(): Promise<DriveBackupFileInfo | null> {
  const query = encodeURIComponent(
    `(name='${BACKUP_FILENAME}' or name='mentor-vocab-backup.json') and trashed=false`
  );
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&spaces=drive&orderBy=modifiedTime desc&fields=files(id,name,modifiedTime,size)`;
  const res = await driveFetch(url);
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Unable to check Google Drive backups (${res.status}): ${errText}`);
  }
  const data = (await res.json()) as { files?: DriveBackupFileInfo[] };
  return data.files && data.files.length > 0 ? data.files[0] : null;
}

export async function uploadDriveBackup(
  jsonPayload: string,
  existingFileId?: string
): Promise<DriveBackupFileInfo> {
  const boundary = `vocab_backup_${Date.now()}`;
  const metadata = existingFileId
    ? {
        name: BACKUP_FILENAME,
        mimeType: 'application/json',
      }
    : {
        name: BACKUP_FILENAME,
        mimeType: 'application/json',
        description: 'Vocab English Prep complete learning, exam, and word collection backup.',
      };

  const multipartBody =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${jsonPayload}\r\n` +
    `--${boundary}--`;

  const uploadUrl = existingFileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(existingFileId)}?uploadType=multipart&fields=id,name,modifiedTime,size`
    : `https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,modifiedTime,size`;

  const res = await driveFetch(uploadUrl, {
    method: existingFileId ? 'PATCH' : 'POST',
    headers: {
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body: multipartBody,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Drive upload failed (${res.status}): ${errText}`);
  }

  return (await res.json()) as DriveBackupFileInfo;
}

export async function downloadDriveBackup(fileId: string): Promise<string> {
  const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`;
  const res = await driveFetch(url);
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Drive download failed (${res.status}): ${errText}`);
  }
  return res.text();
}

export async function deleteDriveBackupFile(fileId: string): Promise<void> {
  const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`;
  const res = await driveFetch(url, { method: 'DELETE' });
  if (!res.ok && res.status !== 204) {
    const errText = await res.text();
    throw new Error(`Unable to delete Google Drive backup (${res.status}): ${errText}`);
  }
}
