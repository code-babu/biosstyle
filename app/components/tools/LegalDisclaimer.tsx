import React from "react";
import { ShieldAlert, FileText, Mail } from "lucide-react";

export const LegalDisclaimer: React.FC = () => {
  return (
    <section aria-labelledby="disclaimer-heading" className="my-14">
      <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8 backdrop-blur-md">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-2.5 text-amber-400 shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="space-y-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
            <h3 id="disclaimer-heading" className="font-bold text-white text-base">
              Fair-Use, Intellectual Property & DMCA Disclaimer
            </h3>
            <p>
              <strong>BiosStyle</strong> is an independent educational and utility web platform. We
              are not affiliated with, endorsed by, or in any way officially connected with
              Instagram, Meta Platforms, Inc., or any of their subsidiaries.
            </p>
            <p>
              This free media downloader tool is designed strictly for personal, offline viewing,
              research, and archival purposes. All copyright, trademarks, logos, and original media
              content belong exclusively to their respective owners and content creators. We do not
              host, store, or archive any copyrighted videos on our servers; all video streams are
              retrieved directly from public Content Delivery Networks (CDNs) in accordance with
              public open-graph protocols.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-fuchsia-400" />
                <span>Strictly Public Media Only</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>DMCA Inquiries: contact@biosstyle.com</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
