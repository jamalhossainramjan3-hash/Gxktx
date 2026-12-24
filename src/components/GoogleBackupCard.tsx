import React, { useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertTriangle,
  Check,
  Cloud,
  CloudDownload,
  CloudUpload,
  Copy,
  ExternalLink,
  LogOut,
  RefreshCw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useVocab } from '../context/VocabContext';
import {
  BACKUP_FILENAME,
  checkCurrentDomainAuthorization,
  ClassifiedGoogleAuthError,
  classifyGoogleAuthError,
  clearDomainAuthCheckCache,
  deleteDriveBackupFile,
  DomainAuthCheckResult,
  downloadDriveBackup,
  DriveBackupFileInfo,
  findDriveBackupFile,
  FIREBASE_AUTH_SETTINGS_URL,
  hasInMemoryDriveToken,
  isEmbeddedIframe,
  isStandalonePWA,
  signInWithGoogleDrive,
  signOutGoogleDrive,
  subscribeDriveTokenState,
  subscribeGoogleAuth,
  uploadDriveBackup,
  waitForRedirectSignIn,
} from '../services/googleDriveBackupService';

export const GoogleBackupCard: React.FC = () => {
  const { exportFullBackup, importFullBackup, askConfirm, showNotice } = useVocab();

  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [hasDriveToken, setHasDriveToken] = useState<boolean>(() => hasInMemoryDriveToken());
  const [driveFile, setDriveFile] = useState<DriveBackupFileInfo | null>(null);
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(false);
  const [authIssue, setAuthIssue] = useState<ClassifiedGoogleAuthError | null>(null);
  const [domainCheck, setDomainCheck] = useState<DomainAuthCheckResult | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const inIframe = isEmbeddedIframe();
  const standalonePWA = isStandalonePWA();
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const refreshDriveMetadata = useCallback(async () => {
    if (!hasInMemoryDriveToken()) return;
    setChecking(true);
    try {
      const found = await findDriveBackupFile();
      setDriveFile(found);
    } catch {
      // Metadata check failed silently; explicit actions surface clear messages
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    const unsubAuth = subscribeGoogleAuth((user) => {
      setGoogleUser(user);
      setHasDriveToken(hasInMemoryDriveToken());
      if (!user) {
        setDriveFile(null);
      } else if (hasInMemoryDriveToken()) {
        void refreshDriveMetadata();
      }
    });

    const unsubToken = subscribeDriveTokenState(() => {
      const tokenReady = hasInMemoryDriveToken();
      setHasDriveToken(tokenReady);
      if (tokenReady) {
        setAuthIssue(null);
      }
    });

    let active = true;
    void waitForRedirectSignIn().then((res) => {
      if (!active) return;
      if (res.error) {
        setAuthIssue(classifyGoogleAuthError(res.error));
      } else if (res.user) {
        setGoogleUser(res.user);
        setHasDriveToken(Boolean(res.accessToken || hasInMemoryDriveToken()));
        setAuthIssue(null);
        if (res.accessToken) {
          void refreshDriveMetadata();
        }
      }
    });

    void checkCurrentDomainAuthorization().then((res) => {
      if (active) setDomainCheck(res);
    });

    return () => {
      active = false;
      unsubAuth();
      unsubToken();
    };
  }, [refreshDriveMetadata]);

  const handleCopyHostname = async (hostname: string) => {
    try {
      await navigator.clipboard.writeText(hostname);
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      await showNotice('Domain Name', `Copy and add this hostname in Firebase Console: ${hostname}`);
    }
  };

  const handleGoogleSignIn = async (forceRedirect = false) => {
    setBusy(true);
    setAuthIssue(null);
    clearDomainAuthCheckCache();

    try {
      const outcome = await signInWithGoogleDrive({ forceRedirect });
      if (outcome.status === 'redirecting') {
        return;
      }

      setGoogleUser(outcome.user);
      setHasDriveToken(true);

      let found: DriveBackupFileInfo | null = null;
      let driveCheckError: string | null = null;
      try {
        found = await findDriveBackupFile();
        setDriveFile(found);
      } catch (driveErr) {
        driveCheckError =
          driveErr instanceof Error ? driveErr.message : 'Unable to read Google Drive folder yet.';
      }

      if (driveCheckError) {
        await showNotice(
          'Google Account Signed In',
          `Signed in as ${outcome.user.email || outcome.user.displayName || 'Google user'}, but checking existing backups returned: ${driveCheckError}`
        );
      } else {
        await showNotice(
          'Google Account Connected',
          `Signed in as ${outcome.user.email || outcome.user.displayName || 'Google user'}. ${
            found
              ? `Found your backup (${BACKUP_FILENAME}) in Google Drive.`
              : 'You can now save or restore backups in your Google Drive.'
          }`
        );
      }
    } catch (err) {
      const classified = classifyGoogleAuthError(err);
      setAuthIssue(classified);
      if (classified.kind === 'unauthorized_domain') {
        void checkCurrentDomainAuthorization().then(setDomainCheck);
      }
      await showNotice(classified.title, classified.message);
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    setAuthIssue(null);
    try {
      await signOutGoogleDrive();
      setGoogleUser(null);
      setHasDriveToken(false);
      setDriveFile(null);
    } finally {
      setBusy(false);
    }
  };

  const ensureFreshTokenOrPrompt = async (): Promise<boolean> => {
    if (hasInMemoryDriveToken()) return true;
    const outcome = await signInWithGoogleDrive();
    if (outcome.status === 'redirecting') return false;
    setGoogleUser(outcome.user);
    setHasDriveToken(true);
    return true;
  };

  const handleCloudBackup = async () => {
    setBusy(true);
    setAuthIssue(null);
    try {
      const ready = await ensureFreshTokenOrPrompt();
      if (!ready) return;

      const existing = await findDriveBackupFile();
      if (existing) {
        const ok = await askConfirm({
          title: 'Update Existing Google Drive Backup?',
          message: `A backup from ${new Date(existing.modifiedTime).toLocaleString()} already exists in your Google Drive. Do you want to replace it with your current vocabulary data, progress, and exam history?`,
          confirmLabel: 'Replace Cloud Backup',
        });
        if (!ok) {
          return;
        }
      }

      const payload = exportFullBackup();
      const uploaded = await uploadDriveBackup(payload, existing?.id);
      setDriveFile(uploaded);
      await showNotice(
        'Saved to Google Drive',
        'Your vocabulary collection, learning statuses, search history, bookmarks, and mock exam results are backed up to Google Drive.'
      );
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err || '');
      if (rawMsg.includes('auth/')) {
        const classified = classifyGoogleAuthError(err);
        setAuthIssue(classified);
        await showNotice(classified.title, classified.message);
      } else {
        await showNotice(
          'Google Drive Backup Failed',
          rawMsg || 'Could not upload backup to Google Drive.'
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const handleCloudRestore = async () => {
    setBusy(true);
    setAuthIssue(null);
    try {
      const ready = await ensureFreshTokenOrPrompt();
      if (!ready) return;

      const existing = await findDriveBackupFile();
      if (!existing) {
        setDriveFile(null);
        await showNotice(
          'No Cloud Backup Found',
          `No "${BACKUP_FILENAME}" file was found in your Google Drive yet.`
        );
        return;
      }
      setDriveFile(existing);

      const ok = await askConfirm({
        title: 'Restore Backup from Google Drive?',
        message: `Restore backup saved on ${new Date(existing.modifiedTime).toLocaleString()}? This will replace your current device progress, bookmarks, and settings with the cloud snapshot.`,
        confirmLabel: 'Restore from Drive',
      });
      if (!ok) {
        return;
      }

      const raw = await downloadDriveBackup(existing.id);
      const res = importFullBackup(raw);
      if (res.ok) {
        await showNotice(
          'Cloud Backup Restored',
          'All your vocabulary words, Leitner progress, bookmarks, and exam history have been restored from Google Drive.'
        );
      } else {
        await showNotice('Restore Failed', res.error || 'Backup file could not be validated.');
      }
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err || '');
      if (rawMsg.includes('auth/')) {
        const classified = classifyGoogleAuthError(err);
        setAuthIssue(classified);
        await showNotice(classified.title, classified.message);
      } else {
        await showNotice(
          'Google Drive Restore Failed',
          rawMsg || 'Unable to download backup from Google Drive.'
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteCloudBackup = async () => {
    if (!driveFile) return;
    const ok = await askConfirm({
      title: 'Delete Google Drive Backup?',
      message: `This deletes your backup file ("${BACKUP_FILENAME}") from Google Drive. Your local study progress on this device will stay intact.`,
      confirmLabel: 'Delete Cloud Backup',
      tone: 'danger',
    });
    if (!ok) return;

    setBusy(true);
    try {
      await deleteDriveBackupFile(driveFile.id);
      setDriveFile(null);
      await showNotice('Cloud Backup Deleted', 'The backup file was removed from your Google Drive.');
    } catch (err) {
      await showNotice(
        'Delete Failed',
        err instanceof Error ? err.message : 'Could not delete the Google Drive backup file.'
      );
    } finally {
      setBusy(false);
    }
  };

  const domainNeedsWhitelist =
    (domainCheck && domainCheck.checkedRemotely && !domainCheck.authorized) ||
    authIssue?.kind === 'unauthorized_domain';
  const activeHostname =
    domainCheck?.hostname || authIssue?.hostname || (typeof window !== 'undefined' ? window.location.hostname : '');

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Cloud className="w-4 h-4" />
            <span>Google Account Sync</span>
          </div>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
            Google Drive Cloud Backup
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Link your Google account to save or restore your vocabulary progress, custom words, search history, and exam history across devices.
          </p>
        </div>

        {googleUser && (
          <button
            type="button"
            disabled={busy}
            onClick={handleSignOut}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        )}
      </div>

      {/* Netlify / Custom Domain Authorization Helper */}
      {domainNeedsWhitelist && activeHostname && (
        <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 space-y-2.5">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs text-amber-900 dark:text-amber-200">
              <div className="font-bold">
                Netlify / Custom Domain Needs One-Time Whitelist for Google Sign-In
              </div>
              <p className="leading-relaxed">
                Google Sign-In only permits explicitly authorized domains. Add{' '}
                <code className="font-mono font-semibold bg-white/80 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                  {activeHostname}
                </code>{' '}
                to <strong>Authorized domains</strong> in Firebase Console (takes 10 seconds, works immediately for both Netlify &amp; Android APK without rebuilding).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pl-6">
            <button
              type="button"
              onClick={() => void handleCopyHostname(activeHostname)}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-xs font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100/60 dark:hover:bg-slate-800 transition"
            >
              {copiedDomain ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedDomain ? 'Domain Copied' : `Copy ${activeHostname}`}</span>
            </button>

            <a
              href={FIREBASE_AUTH_SETTINGS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Firebase Authorized Domains</span>
            </a>
          </div>
        </div>
      )}

      {/* Other actionable auth diagnostics (popup blocked, WebAPK, etc.) */}
      {authIssue && authIssue.kind !== 'unauthorized_domain' && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3.5 space-y-2.5">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs text-rose-900 dark:text-rose-200 space-y-1">
              <div className="font-bold">{authIssue.title}</div>
              <p className="leading-relaxed">{authIssue.message}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pl-6">
            {!inIframe && (
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleGoogleSignIn(true)}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition disabled:opacity-50"
              >
                <span>Use Full-Page Google Sign-In</span>
              </button>
            )}
            {inIframe && currentUrl && (
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open App in New Tab to Sign In</span>
              </a>
            )}
          </div>
        </div>
      )}

      {!googleUser ? (
        <div className="flex flex-col gap-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Your app remains 100% functional offline. Connect Google Drive whenever you want a private cloud backup in your personal Google account.
            </p>
            {/* Official Google Sign-In Button styling */}
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleGoogleSignIn(false)}
              className="min-h-[44px] inline-flex items-center justify-center gap-3 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 transition disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
              <span>{busy ? 'Connecting...' : 'Sign in with Google'}</span>
            </button>
          </div>

          {!inIframe && (standalonePWA || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '')) && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
              <span>Running on mobile / Android APK? If popups are blocked:</span>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleGoogleSignIn(true)}
                className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline disabled:opacity-50"
              >
                Sign in with Full-Page Redirect &rarr;
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {googleUser.photoURL ? (
                <img
                  src={googleUser.photoURL}
                  alt={googleUser.displayName || 'Google avatar'}
                  className="h-9 w-9 rounded-full border border-slate-200 dark:border-slate-700 shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="h-9 w-9 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {(googleUser.email || 'G')[0].toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                  {googleUser.displayName || 'Google Account'}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {googleUser.email}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              {driveFile ? (
                <span>
                  Last Drive backup: {new Date(driveFile.modifiedTime).toLocaleDateString()}{' '}
                  {new Date(driveFile.modifiedTime).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              ) : hasDriveToken ? (
                <span>{checking ? 'Checking Drive...' : 'Ready to sync with Google Drive'}</span>
              ) : (
                <span>Drive access refreshes automatically on backup or restore</span>
              )}
              <button
                type="button"
                disabled={busy || checking}
                onClick={() => void refreshDriveMetadata()}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
                aria-label="Check Google Drive backup status"
                title="Refresh backup status"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {!hasDriveToken && (
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/70 dark:bg-indigo-950/30 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-indigo-900 dark:text-indigo-200">
                For security, Drive access tokens clear when the app reloads. Reconnect once to check or sync Drive.
              </span>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleGoogleSignIn(false)}
                className="min-h-[34px] px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition disabled:opacity-50"
              >
                Reconnect Google Drive
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={handleCloudBackup}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition disabled:opacity-50"
            >
              <CloudUpload className="w-4 h-4" />
              <span>{busy ? 'Working...' : 'Back Up to Google Drive'}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={handleCloudRestore}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition disabled:opacity-50"
            >
              <CloudDownload className="w-4 h-4 text-emerald-500" />
              <span>Restore from Google Drive</span>
            </button>
          </div>

          {driveFile && (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={busy}
                onClick={handleDeleteCloudBackup}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Drive backup file</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
