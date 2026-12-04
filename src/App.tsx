import React, { useCallback, useState } from 'react';
import { CampaignAuditPanel } from './components/CampaignAuditPanel';
import { CinemaPlayerStage } from './components/CinemaPlayerStage';
import { SceneTimelineBoard } from './components/SceneTimelineBoard';
import { StudioHeader, StudioTab } from './components/StudioHeader';
import { AspectRatioMode, CAMPAIGN_CARD_INFO } from './motion/campaignTimeline';

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>('player');
  const [aspectRatio, setAspectRatio] = useState<AspectRatioMode>('9:16');
  const [requestedStartFrame, setRequestedStartFrame] = useState<number | null>(null);

  const handlePlayScene = useCallback((startFrame: number) => {
    setRequestedStartFrame(startFrame);
    setActiveTab('player');
  }, []);

  const handleClearRequestedStartFrame = useCallback(() => {
    setRequestedStartFrame(null);
  }, []);

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-[#F4F8FC] text-slate-900">
      <StudioHeader activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'player' && (
          <CinemaPlayerStage
            aspectRatio={aspectRatio}
            onChangeAspectRatio={setAspectRatio}
            requestedStartFrame={requestedStartFrame}
            onClearRequestedStartFrame={handleClearRequestedStartFrame}
          />
        )}

        {activeTab === 'storyboard' && (
          <SceneTimelineBoard onPlayScene={handlePlayScene} />
        )}

        {activeTab === 'audit' && <CampaignAuditPanel />}
      </main>

      <footer className="border-t border-slate-200 bg-white/70 py-5 px-4 sm:px-6 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            {CAMPAIGN_CARD_INFO.groupName} · {CAMPAIGN_CARD_INFO.universityName}
          </span>
          <span>
            تلگرام و بله: {CAMPAIGN_CARD_INFO.telegram} · اینستاگرام: {CAMPAIGN_CARD_INFO.instagram}
          </span>
        </div>
      </footer>
    </div>
  );
}
