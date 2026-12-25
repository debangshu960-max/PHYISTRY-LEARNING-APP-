import { useState } from 'react';
import { CheckCircle2, Download, Smartphone, WifiOff } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function InstallAppCard() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="gold-card rounded-2xl p-4 space-y-3">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5C542]/40 bg-[#050B1F] overflow-hidden">
          <img
            src="/pwa-192x192.png"
            alt="PHYSITRY app icon"
            className="h-full w-full object-cover"
          />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-[#FFE184]">Android App &amp; APK</h3>
          <p className="mt-0.5 text-[11px] leading-snug text-[#9FB0D9]">
            Install PHYSITRY full-screen on your phone or package it as an APK.
          </p>
        </div>
      </div>

      {isInstalled ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-3 py-2.5 text-xs font-semibold text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Installed on this device as an app
        </div>
      ) : isInstallable ? (
        <button
          type="button"
          onClick={install}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F5C542] text-xs font-bold text-[#050B1F] hover:bg-[#FFE184] transition-colors"
        >
          <Download className="h-4 w-4" />
          Install App on Android / Chrome
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setShowGuide((s) => !s)}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#F5C542]/45 bg-[#F5C542]/12 text-xs font-bold text-[#FFE184] hover:bg-[#F5C542]/20 transition-colors"
        >
          <Smartphone className="h-4 w-4" />
          {showGuide ? 'Hide Install / APK Steps' : isIOS ? 'Install on iPhone / iPad' : 'How to Install / Export APK'}
        </button>
      )}

      {showGuide && !isInstalled && (
        <div className="rounded-xl border border-white/10 bg-[#050B1F] p-3 space-y-2.5 text-[11.5px] leading-relaxed text-[#CBD8FF] animate-fade-in">
          {isIOS ? (
            <div>
              <p className="font-bold text-white">iPhone / iPad (Safari)</p>
              <p className="mt-1">1. Tap the <strong>Share</strong> icon in Safari toolbar.</p>
              <p>2. Select <strong>Add to Home Screen</strong> → <strong>Add</strong>.</p>
            </div>
          ) : (
            <div>
              <p className="font-bold text-white">1. Install Immediately (No APK needed)</p>
              <p className="mt-1">
                Open this published app link in <strong>Chrome on Android</strong>, tap the
                <strong> ⋮ menu</strong> → <strong>Install app</strong> / <strong>Add to Home screen</strong>.
              </p>
            </div>
          )}
          <div className="border-t border-white/10 pt-2">
            <p className="font-bold text-[#FFE184]">2. Generate a Signed .APK File</p>
            <p className="mt-1">
              Publish the app, copy its public URL, open <strong>pwabuilder.com</strong>, paste
              the URL, and choose <strong>Package for stores → Android</strong> to download your
              ready-to-install <strong>.apk / .aab</strong> package.
            </p>
          </div>
          <p className="flex items-center gap-1.5 text-[10.5px] text-[#8FA2CF]">
            <WifiOff className="h-3.5 w-3.5 text-[#F5C542] shrink-0" />
            Offline caching is enabled for chapters, formulas, and all 45-Q tests.
          </p>
        </div>
      )}
    </div>
  );
}
