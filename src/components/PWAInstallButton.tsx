import React, { useState } from 'react';
import { Download, Smartphone, Share, MoreVertical, X, Wifi } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  showBengali?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ showBengali = true }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Suppress button when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        setShowGuide(true);
      }
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800 transition-colors hover:border-sky-300 hover:bg-sky-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        title="Install as Mobile App (Offline Ready)"
      >
        {isInstallable ? (
          <Download className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
        ) : (
          <Smartphone className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
        )}
        <span>{isInstallable ? 'Install App' : isIOS ? 'Install on iOS' : 'Mobile App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="pwa-guide-title"
                  className="text-base font-bold text-slate-900"
                >
                  Use Form 1040 Guide as a Mobile App
                </h3>
                {showBengali && (
                  <p className="mt-0.5 text-xs text-slate-600">
                    মোবাইলে অ্যাপ হিসেবে ইনস্টল করলে ইন্টারনেট ছাড়াই (Offline) পড়াশোনা ও প্র্যাকটিস এক্সাম দেওয়া যাবে।
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close install guide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isInstallable && (
              <button
                type="button"
                onClick={async () => {
                  await install();
                  setShowGuide(false);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Install Now (1-Tap)
              </button>
            )}

            <div className="space-y-3 text-xs text-slate-700">
              <div className={`rounded-xl border p-3.5 space-y-1.5 ${!isIOS ? 'border-sky-200 bg-sky-50/50' : 'border-slate-200 bg-slate-50'}`}>
                <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                  <MoreVertical className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                  Android (Google Chrome)
                </div>
                <p>
                  1. Open <strong>asraf-tax.github.io/taxpractice</strong> directly in Chrome.
                </p>
                <p>
                  2. Tap the top-right <strong>⋮ Menu</strong> &rarr; <strong>Add to Home screen</strong> &rarr; <strong>Install</strong>.
                </p>
                {showBengali && (
                  <p className="text-[11px] text-slate-600">
                    (Chrome-এ খুলে ডান পাশের ⋮ মেনু থেকে &ldquo;Install app&rdquo; বা &ldquo;Add to Home screen&rdquo; চাপুন।)
                  </p>
                )}
              </div>

              <div className={`rounded-xl border p-3.5 space-y-1.5 ${isIOS ? 'border-sky-200 bg-sky-50/50' : 'border-slate-200 bg-slate-50'}`}>
                <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                  <Share className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                  iPhone / iPad (Safari)
                </div>
                <p>
                  1. Open <strong>asraf-tax.github.io/taxpractice</strong> in Safari (not an in-app browser).
                </p>
                <p>
                  2. Tap the <strong>Share</strong> icon (square with upward arrow) &rarr; <strong>Add to Home Screen</strong>.
                </p>
                {showBengali && (
                  <p className="text-[11px] text-slate-600">
                    (Safari-র নিচে Share বাটনে চাপ দিয়ে &ldquo;Add to Home Screen&rdquo; সিলেক্ট করুন।)
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-800">
                <Wifi className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>Works offline after first load · Full-screen app icon on Home Screen</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full rounded-xl border border-slate-200 bg-slate-100 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
