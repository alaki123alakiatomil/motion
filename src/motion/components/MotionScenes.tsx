import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  CAMPAIGN_CARD_INFO,
  CAMPAIGN_SCENES,
  JAHADI_LOGO_SRC,
  NABZ_LIGHT_LOGO_SRC,
  toPersianDigits,
} from '../campaignTimeline';
import { AnimatedProgressRing } from './AnimatedProgressRing';
import { AtmosphereLayer } from './AtmosphereLayer';
import { EcgPulseSvg } from './EcgPulseSvg';
import { KineticWordLine } from './KineticWordLine';

const useLayoutMetrics = () => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  return { width, height, isPortrait };
};

/** Expanding subtle radial shockwave rings on beat arrivals */
const PulseShockwave: React.FC<{
  color: string;
  triggerFrame?: number;
  size?: number;
}> = ({ color, triggerFrame = 0, size = 480 }) => {
  const frame = useCurrentFrame();
  const local = frame - triggerFrame;
  if (local < 0 || local > 52) return null;
  const p = interpolate(local, [0, 52], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(p, [0, 1], [0.35, 1.5]);
  const opacity = interpolate(p, [0, 0.2, 1], [0, 0.4, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: size,
        height: size,
        borderRadius: '9999px',
        border: `3px solid ${color}`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        pointerEvents: 'none',
      }}
    />
  );
};

/** Animated Persian numeric count-up helper */
const AnimatedMetricText: React.FC<{
  targetValue: number;
  decimals?: number;
  suffix?: string;
  startFrame?: number;
  durationFrames?: number;
}> = ({ targetValue, decimals = 0, suffix = '', startFrame = 10, durationFrames = 36 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame - startFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = 1 - Math.pow(1 - t, 3);
  const current = targetValue * eased;
  const formatted =
    decimals > 0 ? current.toFixed(decimals).replace('.', '٫') : String(Math.round(current));
  return (
    <>
      {toPersianDigits(formatted)}
      {suffix}
    </>
  );
};

/**
 * Prominent, generously-margined animated Beat Stamp at top of scenes 2-9
 * Keeps all typography safely away from outer frame edges while making the Beat Number unmistakable.
 */
const TopSceneStamp: React.FC<{
  beatTag: string;
  date: string;
  accent: string;
}> = ({ beatTag, date, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();

  const pop = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 175, mass: 0.9 },
  });
  const beatPulse = 1 + Math.max(0, Math.sin(frame * 0.22)) * 0.045;
  const sheenPos = interpolate(frame % 90, [0, 42], [-120, 220], {
    extrapolateRight: 'clamp',
  });
  const barWidth = interpolate(frame, [4, 34], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      dir="rtl"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: isPortrait ? 14 : 10,
        width: '100%',
        padding: isPortrait ? '84px 52px 6px' : '50px 84px 4px',
        opacity: interpolate(pop, [0, 1], [0.25, 1]),
        transform: `translateY(${interpolate(pop, [0, 1], [-18, 0])}px)`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: isPortrait ? 18 : 16 }}>
          <Img
            src={JAHADI_LOGO_SRC}
            style={{
              width: isPortrait ? 82 : 68,
              height: isPortrait ? 82 : 68,
              objectFit: 'contain',
              filter: 'drop-shadow(0 8px 16px rgba(15,23,42,0.16))',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
            {/* Giant Animated Beat Number Hero Badge */}
            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                display: 'inline-flex',
                alignItems: 'center',
                gap: isPortrait ? 14 : 12,
                padding: isPortrait ? '10px 26px' : '8px 22px',
                borderRadius: 18,
                background: `linear-gradient(135deg, ${accent} 0%, #0F172A 190%)`,
                color: '#FFFFFF',
                boxShadow: `0 12px 28px ${accent}52`,
                transform: `scale(${interpolate(pop, [0, 1], [0.74, 1]) * beatPulse})`,
                transformOrigin: 'right center',
              }}
            >
              {/* Animated Shimmer Sweep */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  width: 90,
                  left: `${sheenPos}%`,
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.34), transparent)',
                  transform: 'skewX(-18deg)',
                  pointerEvents: 'none',
                }}
              />
              {/* Pulsing Heartbeat Indicator */}
              <span
                style={{
                  width: isPortrait ? 14 : 12,
                  height: isPortrait ? 14 : 12,
                  borderRadius: '9999px',
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 0 12px rgba(255,255,255,0.9)',
                  transform: `scale(${1 + Math.max(0, Math.sin(frame * 0.25)) * 0.45})`,
                  flexShrink: 0,
                }}
              />
              <span
                className="font-display-fa"
                style={{
                  fontSize: isPortrait ? 42 : 34,
                  lineHeight: 1.2,
                  letterSpacing: '0.01em',
                }}
              >
                {beatTag}
              </span>
            </div>

            <span
              style={{
                fontSize: isPortrait ? 22 : 18,
                fontWeight: 800,
                color: '#334155',
                paddingRight: 4,
              }}
            >
              {date}
            </span>
          </div>
        </div>

        <Img
          src={NABZ_LIGHT_LOGO_SRC}
          style={{
            height: isPortrait ? 60 : 50,
            objectFit: 'contain',
          }}
        />
      </div>

      {/* Dynamic progress accent bar */}
      <div
        style={{
          width: '100%',
          height: 4,
          borderRadius: 4,
          backgroundColor: 'rgba(15,23,42,0.08)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${barWidth}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${accent}, #38BDF8)`,
          }}
        />
      </div>
    </div>
  );
};

/* ============================================================================
 * SCENE 1: INTRO — "هر ضربان، یک جانِ تازه" (264 frames · 8.8s)
 * ============================================================================ */
export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { width, isPortrait } = useLayoutMetrics();

  const logoSpring = spring({
    frame: frame + 6,
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.85 },
  });
  const crestSpring = spring({
    frame: frame + 9,
    fps,
    config: { damping: 13, stiffness: 160 },
  });
  const badgeBeat = 1 + Math.max(0, Math.sin(frame * 0.22)) * 0.045;
  const pulseScale = 1 + 0.045 * Math.sin(frame * 0.22);
  const subFade = interpolate(frame, [0, 22], [0.82, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex="#0EA5E9" secondaryHex="#BAE6FD" />
      <PulseShockwave color="#0EA5E9" triggerFrame={10} size={isPortrait ? 580 : 520} />
      <PulseShockwave color="#0284C7" triggerFrame={72} size={isPortrait ? 680 : 620} />
      <PulseShockwave color="#38BDF8" triggerFrame={165} size={isPortrait ? 720 : 660} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: isPortrait ? '96px 54px' : '64px 96px',
          gap: isPortrait ? 30 : 20,
        }}
      >
        {/* Prominent Animated Beat Range Stamp */}
        <div
          dir="rtl"
          className="font-display-fa"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: isPortrait ? '10px 30px' : '8px 26px',
            borderRadius: 18,
            background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
            color: '#FFFFFF',
            fontSize: isPortrait ? 38 : 30,
            boxShadow: '0 14px 30px rgba(2,132,199,0.32)',
            transform: `scale(${interpolate(crestSpring, [0, 1], [0.76, 1]) * badgeBeat})`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: '9999px',
              backgroundColor: '#FFFFFF',
            }}
          />
          <span>پویش نبض امید · ضربان ۱ تا ۱۴</span>
        </div>

        {/* High-res Uploaded Jahadi Crest */}
        <div
          style={{
            transform: `scale(${interpolate(crestSpring, [0, 1], [0.76, 1])}) rotate(${Math.sin(frame * 0.055) * 2.2}deg)`,
            opacity: interpolate(crestSpring, [0, 1], [0.85, 1]),
          }}
        >
          <Img
            src={JAHADI_LOGO_SRC}
            style={{
              width: isPortrait ? 215 : 160,
              height: isPortrait ? 215 : 160,
              objectFit: 'contain',
              filter: 'drop-shadow(0 18px 34px rgba(15,23,42,0.18))',
            }}
          />
        </div>

        {/* Nabz-e-Omid Light Calligraphy Logo */}
        <div
          style={{
            transform: `scale(${interpolate(logoSpring, [0, 1], [0.85, 1]) * pulseScale})`,
            opacity: interpolate(logoSpring, [0, 1], [0.9, 1]),
            filter: 'drop-shadow(0 10px 26px rgba(2,132,199,0.22))',
          }}
        >
          <Img
            src={NABZ_LIGHT_LOGO_SRC}
            style={{
              width: isPortrait ? 500 : 420,
              objectFit: 'contain',
            }}
          />
        </div>

        {/* Live ECG Waveform */}
        <div style={{ width: isPortrait ? width * 0.82 : width * 0.54, height: 100 }}>
          <EcgPulseSvg
            width={isPortrait ? width * 0.82 : width * 0.54}
            height={100}
            color="#0284C7"
            cycles={2.6}
          />
        </div>

        <KineticWordLine
          text="هر ضربان، یک جانِ تازه"
          startFrame={-20}
          staggerFrames={4}
          highlightWords={['ضربان،', 'تازه']}
          highlightColor="#0284C7"
          className="font-display-fa"
          style={{
            fontSize: isPortrait ? 72 : 64,
            color: '#0F172A',
            lineHeight: 1.25,
          }}
        />

        <div
          dir="rtl"
          style={{
            opacity: subFade,
            transform: `translateY(${interpolate(subFade, [0.82, 1], [8, 0])}px)`,
            fontSize: isPortrait ? 26 : 22,
            fontWeight: 800,
            color: '#334155',
            textAlign: 'center',
          }}
        >
          قرارگاه جهادی منتظران صالح (عج) · دانشگاه علوم پزشکی البرز
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 2: BEATS 1-3 — Morph Cutouts (Beat 1, 2, 3) -> Real Photos (416f · 13.9s)
 * ============================================================================ */
export const SceneBeats1To3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();
  const scene = CAMPAIGN_SCENES[1];

  const morphT = interpolate(frame, [165, 198], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const equipItems = [
    { beat: 'ضربان ۱', src: '/assets/cropped/item_otoscope_alpha.png', label: 'اتوسکوپ', amount: '۷ میلیون' },
    { beat: 'ضربان ۲', src: '/assets/cropped/item_bp_alpha.png', label: '۲ دستگاه فشارسنج', amount: '۳ میلیون' },
    { beat: 'ضربان ۳', src: '/assets/cropped/item_thermometer_alpha.png', label: 'تب‌سنج دیجیتال', amount: '۳۰۰ هزار' },
  ];

  const photoZoom1 = interpolate(frame, [175, 416], [1.0, 1.13], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [175, 416], [-12, 12]);

  const ringSlide = spring({
    frame: frame - 210,
    fps,
    config: { damping: 12, stiffness: 145 },
  });

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex={scene.accentHex} secondaryHex="#A7F3D0" />
      <PulseShockwave color="#059669" triggerFrame={175} size={580} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: isPortrait ? 86 : 54,
        }}
      >
        <TopSceneStamp beatTag={scene.beatTag} date={scene.dateTag} accent={scene.accentHex} />

        {/* Center Visual Stage */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isPortrait ? '16px 52px' : '12px 84px',
          }}
        >
          {/* Phase 1: 3D Floating Cutouts with Giant Beat 1, 2, 3 Badges */}
          <div
            style={{
              position: 'absolute',
              inset: isPortrait ? '18px 52px' : '12px 84px',
              display: 'flex',
              flexDirection: isPortrait ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 22 : 34,
              opacity: 1 - morphT,
              transform: `scale(${interpolate(morphT, [0, 1], [1, 1.18])})`,
              filter: `blur(${morphT * 9}px)`,
            }}
          >
            {equipItems.map((item, idx) => {
              const s = spring({
                frame: frame - (8 + idx * 14),
                fps,
                config: { damping: 11, stiffness: 155 },
              });
              const floatY = Math.sin(frame * 0.1 + idx * 1.4) * 9;
              const tilt = Math.cos(frame * 0.08 + idx) * 2.5;
              return (
                <div
                  key={item.label}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: isPortrait ? 'row' : 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 18,
                    width: isPortrait ? '100%' : '31%',
                    padding: isPortrait ? '20px 30px' : '24px 22px',
                    borderRadius: 28,
                    background: 'rgba(255,255,255,0.94)',
                    border: '2px solid rgba(5,150,105,0.32)',
                    boxShadow: '0 22px 48px rgba(15,23,42,0.1)',
                    transform: `perspective(1000px) rotateY(${tilt}deg) translateY(${interpolate(s, [0, 1], [54, 0]) + floatY}px) scale(${s})`,
                    opacity: s,
                  }}
                >
                  <Img
                    src={item.src}
                    style={{
                      width: isPortrait ? 175 : 195,
                      height: isPortrait ? 140 : 155,
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 12px 22px rgba(15,23,42,0.18))',
                    }}
                  />
                  <div dir="rtl" style={{ textAlign: isPortrait ? 'right' : 'center' }}>
                    <div
                      className="font-display-fa"
                      style={{
                        display: 'inline-block',
                        padding: '4px 16px',
                        borderRadius: 12,
                        backgroundColor: '#059669',
                        color: '#FFFFFF',
                        fontSize: isPortrait ? 28 : 22,
                        marginBottom: 8,
                        boxShadow: '0 6px 14px rgba(5,150,105,0.3)',
                      }}
                    >
                      {item.beat}
                    </div>
                    <div className="font-display-fa" style={{ fontSize: isPortrait ? 40 : 32, color: '#0F172A' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: isPortrait ? 25 : 20, color: '#059669', fontWeight: 800 }}>
                      {item.amount} تومان
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Phase 2: Real Delivered Equipment Photos + 100% Ring */}
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: isPortrait ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 24 : 44,
              opacity: morphT,
              transform: `scale(${interpolate(morphT, [0, 1], [0.84, 1])})`,
            }}
          >
            <div
              style={{
                flex: isPortrait ? undefined : 1.45,
                width: isPortrait ? '100%' : undefined,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div
                style={{
                  borderRadius: 28,
                  overflow: 'hidden',
                  border: '2px solid rgba(5,150,105,0.4)',
                  boxShadow: '0 24px 52px rgba(15,23,42,0.14)',
                }}
              >
                <Img
                  src="/assets/cropped/report_1_3_equip1.jpg"
                  style={{
                    width: '100%',
                    height: isPortrait ? 280 : 245,
                    objectFit: 'cover',
                    transform: `scale(${photoZoom1}) translateX(${panX}px)`,
                  }}
                />
              </div>
              <div
                style={{
                  borderRadius: 28,
                  overflow: 'hidden',
                  border: '2px solid rgba(5,150,105,0.35)',
                  boxShadow: '0 22px 44px rgba(15,23,42,0.12)',
                }}
              >
                <Img
                  src="/assets/cropped/report_1_3_equip2.jpg"
                  style={{
                    width: '100%',
                    height: isPortrait ? 265 : 230,
                    objectFit: 'cover',
                    transform: `scale(${2.14 - photoZoom1}) translateX(${-panX}px)`,
                  }}
                />
              </div>
            </div>

            <div
              style={{
                flex: isPortrait ? undefined : 0.85,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
                transform: `translateY(${interpolate(ringSlide, [0, 1], [34, 0])}px)`,
              }}
            >
              <AnimatedProgressRing
                targetPercent={100}
                size={isPortrait ? 195 : 205}
                accentColor="#059669"
                label="ضربان ۱ تا ۳ کامل شد"
                startFrame={192}
              />
              <div
                dir="rtl"
                style={{
                  fontSize: isPortrait ? 27 : 22,
                  fontWeight: 800,
                  color: '#065F46',
                  backgroundColor: '#ECFDF5',
                  border: '1.5px solid #6EE7B7',
                  padding: '12px 22px',
                  borderRadius: 18,
                  textAlign: 'center',
                  lineHeight: 1.4,
                }}
              >
                + ۲ دستگاه گلوکومتر هدیه با مابقی همت شما!
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Minimal Kinetic Headline */}
        <div dir="rtl" style={{ padding: isPortrait ? '0 52px' : '0 84px', textAlign: 'center' }}>
          <div className="font-display-fa tabular-nums" style={{ fontSize: isPortrait ? 56 : 46, color: '#059669', lineHeight: 1.15 }}>
            <AnimatedMetricText targetValue={12.3} decimals={1} suffix=" میلیون تومان" startFrame={24} durationFrames={50} />
          </div>
          <KineticWordLine
            text="تجهیزات ماندگار اردوهای جهادی"
            startFrame={28}
            staggerFrames={5}
            highlightWords={['ماندگار']}
            highlightColor="#059669"
            className="font-display-fa"
            style={{ fontSize: isPortrait ? 42 : 36, color: '#0F172A' }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3: BEAT 4 — Free Medicine & Pharmacy Receipt Zoom (302f · 10.1s)
 * ============================================================================ */
export const SceneBeat4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();
  const scene = CAMPAIGN_SCENES[2];

  const cardPop = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 150 } });
  const receiptPan = interpolate(frame, [15, 290], [1.03, 1.18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tilt = interpolate(frame, [0, 300], [-4.5, 4]);
  const medsFloat = Math.sin(frame * 0.11) * 10;

  const medsTags = ['آزیترومایسین', 'پنتوپرازول', 'لوزارتان', 'لووتیروکسین', 'اسپری و شربت'];

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex={scene.accentHex} secondaryHex="#BAE6FD" />
      <PulseShockwave color="#0284C7" triggerFrame={92} size={580} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: isPortrait ? 86 : 54,
        }}
      >
        <TopSceneStamp beatTag={scene.beatTag} date={scene.dateTag} accent={scene.accentHex} />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: isPortrait ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isPortrait ? 28 : 54,
            padding: isPortrait ? '16px 52px' : '12px 84px',
          }}
        >
          {/* Huge Zoomed Receipt Card */}
          <div
            style={{
              position: 'relative',
              width: isPortrait ? '94%' : '50%',
              height: isPortrait ? 680 : 560,
              borderRadius: 34,
              overflow: 'hidden',
              border: '2px solid rgba(2,132,199,0.45)',
              boxShadow: '0 28px 64px rgba(15,23,42,0.16)',
              backgroundColor: '#FFFFFF',
              transform: `perspective(1100px) rotateY(${tilt}deg) scale(${interpolate(cardPop, [0, 1], [0.8, 1])})`,
              opacity: cardPop,
            }}
          >
            <Img
              src="/assets/cropped/report_4_receipt.jpg"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${receiptPan})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.85) 24%, transparent 50%)',
              }}
            />
            <div
              dir="rtl"
              style={{
                position: 'absolute',
                bottom: 24,
                right: 28,
                left: 28,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: 22, color: '#0284C7', fontWeight: 800 }}>
                  ضربان ۴ · فاکتور داروخانه دکتر میرکاظمی
                </div>
                <div className="font-display-fa tabular-nums" style={{ fontSize: isPortrait ? 50 : 42, color: '#0F172A' }}>
                  ۲۵,۱۰۳,۲۲۰ ریال
                </div>
              </div>
              <Img
                src="/assets/cropped/item_meds1_alpha.png"
                style={{
                  width: 130,
                  height: 105,
                  objectFit: 'contain',
                  transform: `translateY(${medsFloat}px)`,
                }}
              />
            </div>
          </div>

          {/* Minimal Punchy Metrics + Staggered Pill Tags */}
          <div
            dir="rtl"
            style={{
              flex: isPortrait ? undefined : 0.85,
              display: 'flex',
              flexDirection: 'column',
              alignItems: isPortrait ? 'center' : 'flex-start',
              textAlign: isPortrait ? 'center' : 'right',
              gap: 18,
            }}
          >
            <div
              className="font-display-fa tabular-nums"
              style={{
                fontSize: isPortrait ? 88 : 78,
                color: '#0284C7',
                lineHeight: 1.05,
              }}
            >
              <AnimatedMetricText targetValue={13} suffix=" قلم دارو" startFrame={18} durationFrames={38} />
            </div>
            <KineticWordLine
              text="نسخهٔ رایگان امید در مناطق کم‌برخوردار"
              startFrame={28}
              staggerFrames={5}
              highlightWords={['رایگان', 'امید']}
              highlightColor="#0284C7"
              className="font-display-fa"
              style={{
                fontSize: isPortrait ? 46 : 40,
                color: '#0F172A',
                justifyContent: isPortrait ? 'center' : 'flex-start',
              }}
            />
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: isPortrait ? 'center' : 'flex-start',
                gap: 10,
                marginTop: 4,
              }}
            >
              {medsTags.map((tag, i) => {
                const tagSpring = spring({
                  frame: frame - (55 + i * 18),
                  fps,
                  config: { damping: 12, stiffness: 165 },
                });
                return (
                  <span
                    key={tag}
                    style={{
                      fontSize: isPortrait ? 22 : 18,
                      fontWeight: 800,
                      color: '#0369A1',
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      border: '1.5px solid rgba(2,132,199,0.28)',
                      padding: '8px 16px',
                      borderRadius: 14,
                      boxShadow: '0 8px 18px rgba(15,23,42,0.06)',
                      opacity: tagSpring,
                      transform: `scale(${interpolate(tagSpring, [0, 1], [0.75, 1])})`,
                    }}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4: BEAT 5 — Emotional Patient Rescue & 30M Surgery (458f · 15.3s)
 * ============================================================================ */
export const SceneBeat5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();
  const scene = CAMPAIGN_SCENES[3];

  const heroNum = spring({ frame: frame - 10, fps, config: { damping: 11, stiffness: 155 } });
  const photo1Spring = spring({ frame: frame - 120, fps, config: { damping: 13, stiffness: 140 } });
  const photo2Spring = spring({ frame: frame - 210, fps, config: { damping: 13, stiffness: 140 } });

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex={scene.accentHex} secondaryHex="#FDE68A" />
      <PulseShockwave color="#D97706" triggerFrame={18} size={560} />
      <PulseShockwave color="#D97706" triggerFrame={295} size={640} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: isPortrait ? 86 : 54,
        }}
      >
        <TopSceneStamp beatTag={scene.beatTag} date={scene.dateTag} accent={scene.accentHex} />

        {/* Big Impact Number + Emotional Story */}
        <div
          dir="rtl"
          style={{
            padding: isPortrait ? '12px 52px 0' : '6px 84px 0',
            textAlign: 'center',
            transform: `scale(${interpolate(heroNum, [0, 1], [0.82, 1])})`,
            opacity: heroNum,
          }}
        >
          <div className="font-display-fa tabular-nums" style={{ fontSize: isPortrait ? 88 : 74, color: '#D97706', lineHeight: 1.05 }}>
            <AnimatedMetricText targetValue={30} suffix=" میلیون تومان" startFrame={16} durationFrames={54} />
          </div>
          <KineticWordLine
            text="جراحی بدون دستمزد استاد و نجات پدر ۵۵ ساله پس از ۲۰ سال"
            startFrame={24}
            staggerFrames={5}
            highlightWords={['نجات', '۲۰', 'سال']}
            highlightColor="#D97706"
            className="font-display-fa"
            style={{ fontSize: isPortrait ? 40 : 33, color: '#0F172A', marginTop: 8 }}
          />
        </div>

        {/* Two Large Cropped Real Proof Cards */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: isPortrait ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isPortrait ? 22 : 40,
            padding: isPortrait ? '14px 52px' : '10px 84px',
          }}
        >
          {/* Card 1: Dental Receipts for Mother */}
          <div
            style={{
              position: 'relative',
              width: isPortrait ? '100%' : '46%',
              height: isPortrait ? 405 : 415,
              borderRadius: 28,
              overflow: 'hidden',
              border: '2px solid rgba(217,119,6,0.4)',
              boxShadow: '0 24px 54px rgba(15,23,42,0.14)',
              backgroundColor: '#FFFFFF',
              transform: `translateX(${interpolate(photo1Spring, [0, 1], [70, 0])}px) rotate(${interpolate(photo1Spring, [0, 1], [5, -1.5])}deg)`,
              opacity: photo1Spring,
            }}
          >
            <Img
              src="/assets/cropped/report_5_dental.jpg"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(frame, [120, 450], [1.02, 1.15])})`,
              }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.82) 26%, transparent 55%)' }} />
            <div dir="rtl" style={{ position: 'absolute', bottom: 18, right: 24, left: 24 }}>
              <div className="font-display-fa tabular-nums" style={{ fontSize: isPortrait ? 36 : 30, color: '#B45309' }}>
                ۴,۲۸۰,۰۰۰ تومان
              </div>
              <div style={{ fontSize: isPortrait ? 22 : 18, color: '#0F172A', fontWeight: 800 }}>
                ترمیم دندان مادر سرپرست با فرزند شیرخوار
              </div>
            </div>
          </div>

          {/* Card 2: Pharmacy Receipt for Mother */}
          <div
            style={{
              position: 'relative',
              width: isPortrait ? '100%' : '46%',
              height: isPortrait ? 405 : 415,
              borderRadius: 28,
              overflow: 'hidden',
              border: '2px solid rgba(217,119,6,0.4)',
              boxShadow: '0 24px 54px rgba(15,23,42,0.14)',
              backgroundColor: '#FFFFFF',
              transform: `translateX(${interpolate(photo2Spring, [0, 1], [-70, 0])}px) rotate(${interpolate(photo2Spring, [0, 1], [-5, 1.5])}deg)`,
              opacity: photo2Spring,
            }}
          >
            <Img
              src="/assets/cropped/report_5_pharmacy.jpg"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(frame, [210, 450], [1.02, 1.15])})`,
              }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.82) 26%, transparent 55%)' }} />
            <div dir="rtl" style={{ position: 'absolute', bottom: 18, right: 24, left: 24 }}>
              <div className="font-display-fa tabular-nums" style={{ fontSize: isPortrait ? 36 : 30, color: '#B45309' }}>
                ۱,۶۰۵,۳۰۰ تومان
              </div>
              <div style={{ fontSize: isPortrait ? 22 : 18, color: '#0F172A', fontWeight: 800 }}>
                دارو و کاردرمانی بانوی سرپرست پس از جراحی دو مچ دست
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5: BEATS 6 & 7 — Dental Handpieces (344f · 11.5s)
 * ============================================================================ */
export const SceneBeats6To7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();
  const scene = CAMPAIGN_SCENES[4];

  const reveal = interpolate(frame, [142, 172], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s1 = spring({ frame: frame - 8, fps, config: { damping: 11, stiffness: 160 } });
  const zoomReal = interpolate(frame, [145, 344], [1.0, 1.14]);
  const spinFloat = Math.sin(frame * 0.1) * 4;

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex={scene.accentHex} secondaryHex="#A5F3FC" />
      <PulseShockwave color="#0891B2" triggerFrame={152} size={560} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: isPortrait ? 86 : 54,
        }}
      >
        <TopSceneStamp beatTag={scene.beatTag} date={scene.dateTag} accent={scene.accentHex} />

        <div
          style={{
            position: 'relative',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isPortrait ? '16px 52px' : '12px 84px',
          }}
        >
          {/* Phase 1: Floating Metallic Cutouts with Bold Beat 6 & Beat 7 Badges */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: isPortrait ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 30 : 72,
              opacity: 1 - reveal,
              transform: `scale(${interpolate(reveal, [0, 1], [1, 1.24])})`,
            }}
          >
            <div
              style={{
                textAlign: 'center',
                padding: '26px 34px',
                borderRadius: 30,
                backgroundColor: 'rgba(255,255,255,0.94)',
                border: '2px solid rgba(8,145,178,0.34)',
                boxShadow: '0 22px 48px rgba(15,23,42,0.1)',
                transform: `translateY(${interpolate(s1, [0, 1], [55, 0])}px) rotate(${spinFloat}deg)`,
              }}
            >
              <div
                dir="rtl"
                className="font-display-fa"
                style={{
                  display: 'inline-block',
                  padding: '5px 18px',
                  borderRadius: 12,
                  backgroundColor: '#0891B2',
                  color: '#FFFFFF',
                  fontSize: 28,
                  marginBottom: 10,
                  boxShadow: '0 6px 14px rgba(8,145,178,0.28)',
                }}
              >
                ضربان ۶
              </div>
              <Img
                src="/assets/cropped/item_airmotor_alpha.png"
                style={{ width: isPortrait ? 340 : 300, height: 195, objectFit: 'contain' }}
              />
              <div className="font-display-fa" style={{ fontSize: 38, color: '#0F172A' }}>
                ایرموتور آب · ۴.۵ میلیون
              </div>
            </div>

            <div
              style={{
                textAlign: 'center',
                padding: '26px 34px',
                borderRadius: 30,
                backgroundColor: 'rgba(255,255,255,0.94)',
                border: '2px solid rgba(8,145,178,0.34)',
                boxShadow: '0 22px 48px rgba(15,23,42,0.1)',
                transform: `translateY(${interpolate(s1, [0, 1], [-55, 0])}px) rotate(${-spinFloat}deg)`,
              }}
            >
              <div
                dir="rtl"
                className="font-display-fa"
                style={{
                  display: 'inline-block',
                  padding: '5px 18px',
                  borderRadius: 12,
                  backgroundColor: '#0891B2',
                  color: '#FFFFFF',
                  fontSize: 28,
                  marginBottom: 10,
                  boxShadow: '0 6px 14px rgba(8,145,178,0.28)',
                }}
              >
                ضربان ۷
              </div>
              <Img
                src="/assets/cropped/item_angle_alpha.png"
                style={{ width: isPortrait ? 280 : 255, height: 205, objectFit: 'contain' }}
              />
              <div className="font-display-fa" style={{ fontSize: 38, color: '#0F172A' }}>
                آنگل ناخنکی · ۵.۵ میلیون
              </div>
            </div>
          </div>

          {/* Phase 2: Real Photo + Official 100M Rial Invoice */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: isPortrait ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 22 : 38,
              opacity: reveal,
              transform: `scale(${interpolate(reveal, [0, 1], [0.86, 1])})`,
            }}
          >
            <div
              style={{
                flex: isPortrait ? undefined : 1.15,
                width: isPortrait ? '100%' : undefined,
                height: isPortrait ? 470 : 460,
                borderRadius: 30,
                overflow: 'hidden',
                border: '2px solid rgba(8,145,178,0.5)',
                boxShadow: '0 26px 56px rgba(15,23,42,0.16)',
              }}
            >
              <Img
                src="/assets/cropped/report_6_7_photo.jpg"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${zoomReal})`,
                }}
              />
            </div>
            <div
              style={{
                flex: isPortrait ? undefined : 0.9,
                width: isPortrait ? '100%' : undefined,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <div
                style={{
                  width: '100%',
                  borderRadius: 22,
                  overflow: 'hidden',
                  border: '2px solid rgba(15,23,42,0.12)',
                  boxShadow: '0 14px 32px rgba(15,23,42,0.1)',
                }}
              >
                <Img
                  src="/assets/cropped/report_6_7_invoice.jpg"
                  style={{ width: '100%', height: isPortrait ? 235 : 220, objectFit: 'cover' }}
                />
              </div>
              <AnimatedProgressRing
                targetPercent={100}
                size={isPortrait ? 168 : 178}
                accentColor="#0891B2"
                label="ایرموتور J&M + آنگل NSK"
                startFrame={165}
              />
            </div>
          </div>
        </div>

        <div style={{ padding: isPortrait ? '0 52px' : '0 84px', textAlign: 'center' }}>
          <KineticWordLine
            text="۱۰ میلیون تومان تجهیزات دندانپزشکی · صدقهٔ جاریه"
            startFrame={24}
            staggerFrames={5}
            highlightWords={['۱۰', 'میلیون', 'صدقهٔ', 'جاریه']}
            highlightColor="#0891B2"
            className="font-display-fa"
            style={{ fontSize: isPortrait ? 44 : 38, color: '#0F172A' }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6: SARMASHGH 3 — 60 Backpacks Photo + 4-Region Infographic (294f · 9.8s)
 * ============================================================================ */
export const SceneSarmashgh3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();
  const scene = CAMPAIGN_SCENES[5];

  const pop = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 150 } });
  const chartMorph = interpolate(frame, [132, 162], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const photoZoom = interpolate(frame, [0, 150], [1.0, 1.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex={scene.accentHex} secondaryHex="#BBF7D0" />
      <PulseShockwave color="#16A34A" triggerFrame={138} size={560} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: isPortrait ? 86 : 54,
        }}
      >
        <TopSceneStamp beatTag={scene.beatTag} date={scene.dateTag} accent={scene.accentHex} />

        {/* Main Morphing Stage: Phase 1 Real Backpacks Photo -> Phase 2 60-Pack Stats */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isPortrait ? '16px 52px' : '12px 84px',
          }}
        >
          {/* Phase 1: Real Backpacks Photo + 60 Packs Hero */}
          <div
            style={{
              position: 'absolute',
              inset: isPortrait ? '14px 52px' : '10px 84px',
              display: 'flex',
              flexDirection: isPortrait ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 26 : 48,
              opacity: 1 - chartMorph,
              transform: `scale(${interpolate(chartMorph, [0, 1], [1, 1.16])})`,
              filter: `blur(${chartMorph * 8}px)`,
            }}
          >
            <div
              style={{
                width: isPortrait ? '100%' : '54%',
                height: isPortrait ? 520 : 480,
                borderRadius: 34,
                overflow: 'hidden',
                border: '3px solid rgba(22,163,74,0.48)',
                boxShadow: '0 28px 64px rgba(15,23,42,0.16)',
                transform: `perspective(1100px) scale(${interpolate(pop, [0, 1], [0.82, 1])}) rotate(${interpolate(
                  frame,
                  [0, 140],
                  [-1.8, 1.4]
                )}deg)`,
                opacity: pop,
              }}
            >
              <Img
                src="/assets/cropped/sarmashgh_packs_photo.jpg"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${photoZoom})`,
                }}
              />
            </div>

            <div
              dir="rtl"
              style={{
                flex: isPortrait ? undefined : 0.85,
                display: 'flex',
                flexDirection: 'column',
                alignItems: isPortrait ? 'center' : 'flex-start',
                textAlign: isPortrait ? 'center' : 'right',
                gap: 18,
              }}
            >
              <div className="font-display-fa tabular-nums" style={{ fontSize: isPortrait ? 92 : 82, color: '#16A34A', lineHeight: 1.05 }}>
                <AnimatedMetricText targetValue={60} suffix=" پک کامل" startFrame={12} durationFrames={36} />
              </div>
              <KineticWordLine
                text="۶۰ لبخند، ۶۰ کیف و نوشت‌افزار اهدایی"
                startFrame={20}
                staggerFrames={5}
                highlightWords={['۶۰', 'لبخند،']}
                highlightColor="#16A34A"
                className="font-display-fa"
                style={{
                  fontSize: isPortrait ? 48 : 42,
                  color: '#0F172A',
                  justifyContent: isPortrait ? 'center' : 'flex-start',
                }}
              />
              <div
                style={{
                  fontSize: isPortrait ? 25 : 21,
                  color: '#14532D',
                  backgroundColor: '#DCFCE7',
                  border: '1.5px solid #86EFAC',
                  padding: '12px 22px',
                  borderRadius: 18,
                  fontWeight: 800,
                }}
              >
                آماده‌سازی و توزیع در البرز و عشایر اردبیل · ۱۰۰٪ تکمیل
              </div>
            </div>
          </div>

          {/* Phase 2: Real Geographic + Grade Breakdown Infographics */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 20 : 40,
              opacity: chartMorph,
              transform: `scale(${interpolate(chartMorph, [0, 1], [0.84, 1])})`,
            }}
          >
            <div
              style={{
                height: isPortrait ? 680 : 535,
                aspectRatio: '570 / 935',
                borderRadius: 28,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(22,163,74,0.45)',
                boxShadow: '0 24px 52px rgba(15,23,42,0.14)',
              }}
            >
              <Img
                src="/assets/cropped/sarmashgh_geo_chart.jpg"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${interpolate(frame, [145, 294], [1.0, 1.04])})`,
                }}
              />
            </div>

            <div
              style={{
                height: isPortrait ? 680 : 535,
                aspectRatio: '590 / 935',
                borderRadius: 28,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(22,163,74,0.35)',
                boxShadow: '0 24px 52px rgba(15,23,42,0.14)',
              }}
            >
              <Img
                src="/assets/cropped/sarmashgh_grade_chart.jpg"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${interpolate(frame, [145, 294], [1.04, 1.0])})`,
                }}
              />
            </div>
          </div>
        </div>

        <div dir="rtl" style={{ padding: isPortrait ? '0 52px' : '0 84px', textAlign: 'center', opacity: chartMorph }}>
          <KineticWordLine
            text="حصارک ۳۱ · نظرآباد ۱۴ · پیشاهنگی ۱۳ · عشایر اردبیل ۲ پک"
            startFrame={140}
            staggerFrames={4}
            highlightWords={['۳۱', '۱۴', '۱۳', '۲']}
            highlightColor="#16A34A"
            className="font-display-fa"
            style={{ fontSize: isPortrait ? 38 : 34, color: '#0F172A' }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 7: BEAT 9 — Fluoride Varnish & Children's Smiles (276f · 9.2s)
 * ============================================================================ */
export const SceneBeat9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();
  const scene = CAMPAIGN_SCENES[6];

  const photos = [
    '/assets/cropped/report_9_photo1.jpg',
    '/assets/cropped/report_9_photo2.jpg',
    '/assets/cropped/report_9_photo3.jpg',
    '/assets/cropped/report_9_photo4.jpg',
  ];

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex={scene.accentHex} secondaryHex="#BFDBFE" />
      <PulseShockwave color="#2563EB" triggerFrame={75} size={560} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: isPortrait ? 86 : 54,
        }}
      >
        <TopSceneStamp beatTag={scene.beatTag} date={scene.dateTag} accent={scene.accentHex} />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: isPortrait ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isPortrait ? 24 : 44,
            padding: isPortrait ? '14px 52px' : '12px 84px',
          }}
        >
          {/* 2x2 Mosaic of Real Fluoride Therapy Photos */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: isPortrait ? 18 : 20,
              width: isPortrait ? '100%' : '54%',
            }}
          >
            {photos.map((src, i) => {
              const s = spring({
                frame: frame - (12 + i * 16),
                fps,
                config: { damping: 11, stiffness: 165 },
              });
              const z = interpolate(frame, [20 + i * 16, 270], [1.0, 1.14], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={src}
                  style={{
                    height: isPortrait ? 305 : 265,
                    borderRadius: 24,
                    overflow: 'hidden',
                    border: '2px solid rgba(37,99,235,0.4)',
                    boxShadow: '0 20px 44px rgba(15,23,42,0.14)',
                    transform: `scale(${interpolate(s, [0, 1], [0.72, 1])}) rotate(${(i % 2 === 0 ? -1 : 1) * interpolate(s, [0, 1], [5, 0.8])}deg)`,
                    opacity: s,
                  }}
                >
                  <Img
                    src={src}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transform: `scale(${z})`,
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div
            dir="rtl"
            style={{
              flex: isPortrait ? undefined : 0.85,
              display: 'flex',
              flexDirection: 'column',
              alignItems: isPortrait ? 'center' : 'flex-start',
              textAlign: isPortrait ? 'center' : 'right',
              gap: 18,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Img
                src="/assets/cropped/item_fluoride_alpha.png"
                style={{
                  width: isPortrait ? 145 : 135,
                  height: 115,
                  objectFit: 'contain',
                  transform: `translateY(${Math.sin(frame * 0.1) * 7}px)`,
                }}
              />
              <div className="font-display-fa tabular-nums" style={{ fontSize: isPortrait ? 64 : 58, color: '#2563EB' }}>
                <AnimatedMetricText targetValue={6.4} decimals={1} suffix=" میلیون" startFrame={18} durationFrames={42} />
              </div>
            </div>
            <KineticWordLine
              text="فلورایدتراپی و هدیه به فرزندان بهزیستی"
              startFrame={26}
              staggerFrames={5}
              highlightWords={['بهزیستی', 'فلورایدتراپی']}
              highlightColor="#2563EB"
              className="font-display-fa"
              style={{
                fontSize: isPortrait ? 46 : 40,
                color: '#0F172A',
                justifyContent: isPortrait ? 'center' : 'flex-start',
              }}
            />
            <div
              style={{
                fontSize: isPortrait ? 24 : 20,
                color: '#1E3A8A',
                backgroundColor: '#DBEAFE',
                border: '1.5px solid #93C5FD',
                padding: '10px 20px',
                borderRadius: 16,
                fontWeight: 800,
              }}
            >
              ۲ بسته وارنیش فلوراید · دختربچه‌های ۷ تا ۱۵ سال · ۱۰۰٪ تکمیل
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 8: BEATS 10 & 11 — 8 Specialized Forceps (315f · 10.5s)
 * ============================================================================ */
export const SceneBeats10To11: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();
  const scene = CAMPAIGN_SCENES[7];

  const morph = interpolate(frame, [122, 152], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enter = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 165 } });

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex={scene.accentHex} secondaryHex="#A7F3D0" />
      <PulseShockwave color="#059669" triggerFrame={136} size={560} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: isPortrait ? 86 : 54,
        }}
      >
        <TopSceneStamp beatTag={scene.beatTag} date={scene.dateTag} accent={scene.accentHex} />

        <div
          style={{
            position: 'relative',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isPortrait ? '16px 52px' : '12px 84px',
          }}
        >
          {/* Phase 1: Interlocking Lower (Beat 10) + Upper Forceps (Beat 11) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 34 : 92,
              opacity: 1 - morph,
              transform: `scale(${interpolate(morph, [0, 1], [1, 1.22])})`,
            }}
          >
            <div
              style={{
                textAlign: 'center',
                padding: '22px 26px',
                borderRadius: 28,
                backgroundColor: 'rgba(255,255,255,0.94)',
                border: '2px solid rgba(5,150,105,0.34)',
                boxShadow: '0 22px 44px rgba(15,23,42,0.1)',
                transform: `translateX(${interpolate(enter, [0, 1], [-120, 0])}px) rotate(-6deg)`,
              }}
            >
              <div
                dir="rtl"
                className="font-display-fa"
                style={{
                  display: 'inline-block',
                  padding: '4px 16px',
                  borderRadius: 12,
                  backgroundColor: '#059669',
                  color: '#FFFFFF',
                  fontSize: 26,
                  marginBottom: 8,
                }}
              >
                ضربان ۱۰ · فک پایین
              </div>
              <Img
                src="/assets/cropped/item_forceps_lower_alpha.png"
                style={{ width: isPortrait ? 230 : 250, height: 270, objectFit: 'contain' }}
              />
            </div>

            <div
              style={{
                textAlign: 'center',
                padding: '22px 26px',
                borderRadius: 28,
                backgroundColor: 'rgba(255,255,255,0.94)',
                border: '2px solid rgba(5,150,105,0.34)',
                boxShadow: '0 22px 44px rgba(15,23,42,0.1)',
                transform: `translateX(${interpolate(enter, [0, 1], [120, 0])}px) rotate(6deg)`,
              }}
            >
              <div
                dir="rtl"
                className="font-display-fa"
                style={{
                  display: 'inline-block',
                  padding: '4px 16px',
                  borderRadius: 12,
                  backgroundColor: '#059669',
                  color: '#FFFFFF',
                  fontSize: 26,
                  marginBottom: 8,
                }}
              >
                ضربان ۱۱ · فک بالا
              </div>
              <Img
                src="/assets/cropped/item_forceps_upper_alpha.png"
                style={{ width: isPortrait ? 230 : 250, height: 270, objectFit: 'contain' }}
              />
            </div>
          </div>

          {/* Phase 2: Real 8 Forceps Photo + Dual Invoices */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: isPortrait ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 22 : 40,
              opacity: morph,
              transform: `scale(${interpolate(morph, [0, 1], [0.85, 1])})`,
            }}
          >
            <div
              style={{
                width: isPortrait ? '88%' : '42%',
                height: isPortrait ? 500 : 480,
                borderRadius: 30,
                overflow: 'hidden',
                border: '2px solid rgba(5,150,105,0.45)',
                boxShadow: '0 28px 60px rgba(15,23,42,0.15)',
              }}
            >
              <Img
                src="/assets/cropped/report_10_11_forceps.jpg"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${interpolate(frame, [132, 315], [1.0, 1.12])})`,
                }}
              />
            </div>

            <div
              style={{
                flex: isPortrait ? undefined : 0.9,
                width: isPortrait ? '96%' : undefined,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <div
                style={{
                  width: '100%',
                  borderRadius: 24,
                  overflow: 'hidden',
                  border: '2px solid rgba(15,23,42,0.12)',
                  boxShadow: '0 14px 32px rgba(15,23,42,0.1)',
                }}
              >
                <Img
                  src="/assets/cropped/report_10_11_invoices.jpg"
                  style={{ width: '100%', height: isPortrait ? 240 : 250, objectFit: 'cover' }}
                />
              </div>
              <div dir="rtl" style={{ textAlign: 'center' }}>
                <div className="font-display-fa tabular-nums" style={{ fontSize: isPortrait ? 66 : 58, color: '#059669' }}>
                  ۸ فورسپس · <AnimatedMetricText targetValue={24} suffix=" میلیون" startFrame={140} durationFrames={38} />
                </div>
                <div style={{ fontSize: isPortrait ? 24 : 20, color: '#065F46', fontWeight: 800 }}>
                  از هدف ۶ عدد به ۸ فورسپس کامل · با پشتیبانی قرارگاه
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: isPortrait ? '0 52px' : '0 84px', textAlign: 'center' }}>
          <KineticWordLine
            text="هر لبخندِ خسته، با دستان شما آرام می‌شود"
            startFrame={26}
            staggerFrames={5}
            highlightWords={['لبخندِ', 'آرام']}
            highlightColor="#059669"
            className="font-display-fa"
            style={{ fontSize: isPortrait ? 44 : 38, color: '#0F172A' }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 9: BEATS 12-14 & BEAT 8 — Mother Food Baskets + Active Beats (354f · 11.8s)
 * ============================================================================ */
export const SceneBeats12To14: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isPortrait } = useLayoutMetrics();
  const scene = CAMPAIGN_SCENES[8];

  const basketSpring = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 150 } });
  const activePanelSpring = spring({ frame: frame - 108, fps, config: { damping: 12, stiffness: 145 } });

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex={scene.accentHex} secondaryHex="#FED7AA" />
      <PulseShockwave color="#EA580C" triggerFrame={118} size={560} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: isPortrait ? 86 : 54,
        }}
      >
        <TopSceneStamp beatTag={scene.beatTag} date={scene.dateTag} accent={scene.accentHex} />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: isPortrait ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isPortrait ? 22 : 42,
            padding: isPortrait ? '14px 52px' : '12px 84px',
          }}
        >
          {/* Delivered 2 Food Baskets Photo Pair */}
          <div
            style={{
              display: 'flex',
              gap: 18,
              width: isPortrait ? '100%' : '54%',
              transform: `scale(${interpolate(basketSpring, [0, 1], [0.82, 1])})`,
              opacity: basketSpring,
            }}
          >
            <div style={{ flex: 1, height: isPortrait ? 430 : 445, borderRadius: 28, overflow: 'hidden', border: '2px solid rgba(5,150,105,0.5)', boxShadow: '0 20px 44px rgba(15,23,42,0.14)' }}>
              <Img
                src="/assets/cropped/report_12_basket1.jpg"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${interpolate(frame, [10, 340], [1.0, 1.13])})`,
                }}
              />
            </div>
            <div style={{ flex: 1, height: isPortrait ? 430 : 445, borderRadius: 28, overflow: 'hidden', border: '2px solid rgba(5,150,105,0.5)', boxShadow: '0 20px 44px rgba(15,23,42,0.14)' }}>
              <Img
                src="/assets/cropped/report_12_basket2.jpg"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${interpolate(frame, [10, 340], [1.13, 1.0])})`,
                }}
              />
            </div>
          </div>

          {/* Right/Bottom: Completed Beat 12 + Active Beats 13, 14, 8 */}
          <div
            style={{
              flex: isPortrait ? undefined : 0.9,
              width: isPortrait ? '100%' : undefined,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <div dir="rtl" style={{ textAlign: 'center' }}>
              <div className="font-display-fa" style={{ fontSize: isPortrait ? 46 : 40, color: '#059669' }}>
                ضربان ۱۲ · ۲ بسته ارزاق مادرانه تکمیل شد
              </div>
              <div style={{ fontSize: isPortrait ? 22 : 18, color: '#334155', fontWeight: 700, marginTop: 4 }}>
                برنج ۱۰ کیلویی، روغن، تن، لوبیا و اقلام کامل برای ۲ خانواده
              </div>
            </div>

            {/* Active Beats Grid with explicit Beat numbers 12, 13, 14, 8 */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: isPortrait ? 20 : 24,
                width: '100%',
                padding: '18px 20px',
                borderRadius: 26,
                background: 'rgba(255,255,255,0.94)',
                border: '2px solid rgba(234,88,12,0.35)',
                boxShadow: '0 20px 46px rgba(15,23,42,0.09)',
                transform: `scale(${interpolate(activePanelSpring, [0, 1], [0.88, 1])})`,
                opacity: activePanelSpring,
              }}
            >
              <AnimatedProgressRing
                targetPercent={69}
                size={isPortrait ? 136 : 130}
                accentColor="#0284C7"
                label="ضربان ۱۳ · حافظه"
                startFrame={140}
              />
              <AnimatedProgressRing
                targetPercent={100}
                size={isPortrait ? 136 : 130}
                accentColor="#059669"
                label="ضربان ۱۲ · ارزاق"
                startFrame={35}
              />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <Img
                  src="/assets/cropped/item_jackets_alpha.png"
                  style={{
                    width: isPortrait ? 115 : 105,
                    height: 100,
                    objectFit: 'contain',
                    transform: `translateY(${Math.sin(frame * 0.12) * 5}px)`,
                  }}
                />
                <div dir="rtl" style={{ fontSize: isPortrait ? 20 : 17, fontWeight: 800, color: '#C2410C', textAlign: 'center' }}>
                  ضربان ۱۴ (کاپشن) · ضربان ۸ (دارو)
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: isPortrait ? '0 52px' : '0 84px', textAlign: 'center' }}>
          <KineticWordLine
            text="ضربان‌های ۸، ۱۳ و ۱۴ همچنان منتظر همت شماست"
            startFrame={115}
            staggerFrames={5}
            highlightWords={['۸،', '۱۳', '۱۴', 'شماست']}
            highlightColor="#EA580C"
            className="font-display-fa"
            style={{ fontSize: isPortrait ? 42 : 36, color: '#0F172A' }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 10: FINALE — Official Logos + Animated Digit-by-Digit Card (486f · 16.2s)
 * ============================================================================ */
export const SceneFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { width, isPortrait } = useLayoutMetrics();

  const cardSpring = spring({ frame: frame - 24, fps, config: { damping: 12, stiffness: 145 } });
  const logosSpring = spring({ frame: frame - 6, fps, config: { damping: 12, stiffness: 160 } });
  const glowPulse = 0.25 + 0.18 * Math.sin(frame * 0.18);

  const cardGroups = toPersianDigits(CAMPAIGN_CARD_INFO.cardNumberFormatted).split(' ');

  return (
    <AbsoluteFill>
      <AtmosphereLayer accentHex="#0284C7" secondaryHex="#A7F3D0" />
      <PulseShockwave color="#0284C7" triggerFrame={120} size={620} />
      <PulseShockwave color="#059669" triggerFrame={260} size={660} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: isPortrait ? '96px 54px' : '64px 96px',
          gap: isPortrait ? 28 : 18,
        }}
      >
        {/* Prominent Finale Beat Badge */}
        <div
          dir="rtl"
          className="font-display-fa"
          style={{
            padding: isPortrait ? '8px 26px' : '6px 22px',
            borderRadius: 16,
            backgroundColor: '#0284C7',
            color: '#FFFFFF',
            fontSize: isPortrait ? 34 : 28,
            boxShadow: '0 10px 24px rgba(2,132,199,0.28)',
            transform: `scale(${interpolate(logosSpring, [0, 1], [0.8, 1])})`,
          }}
        >
          شما ضربانِ بعدی این مهربانی هستید
        </div>

        {/* Triple Official Logos */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isPortrait ? 34 : 52,
            transform: `scale(${interpolate(logosSpring, [0, 1], [0.75, 1])})`,
            opacity: logosSpring,
          }}
        >
          <Img
            src={JAHADI_LOGO_SRC}
            style={{
              width: isPortrait ? 150 : 125,
              height: isPortrait ? 150 : 125,
              objectFit: 'contain',
              filter: 'drop-shadow(0 12px 24px rgba(15,23,42,0.16))',
            }}
          />
          <Img
            src={NABZ_LIGHT_LOGO_SRC}
            style={{
              height: isPortrait ? 100 : 84,
              objectFit: 'contain',
              filter: `drop-shadow(0 10px 24px rgba(2,132,199,${glowPulse}))`,
            }}
          />
          <Img
            src="/assets/cropped/logo_kanoon_clean.png"
            style={{
              width: isPortrait ? 140 : 115,
              height: isPortrait ? 140 : 115,
              objectFit: 'contain',
              filter: 'drop-shadow(0 10px 20px rgba(15,23,42,0.12))',
            }}
          />
        </div>

        <div style={{ width: isPortrait ? width * 0.76 : width * 0.46, height: 80 }}>
          <EcgPulseSvg width={isPortrait ? width * 0.76 : width * 0.46} height={80} color="#0284C7" />
        </div>

        <KineticWordLine
          text="نبضِ امید هنوز می‌تپد"
          startFrame={14}
          staggerFrames={6}
          highlightWords={['امید', 'می‌تپد']}
          highlightColor="#0284C7"
          className="font-display-fa"
          style={{ fontSize: isPortrait ? 62 : 54, color: '#0F172A' }}
        />

        {/* Contribution Card with Sequential 4-Digit Highlight Synced to Narration */}
        <div
          dir="rtl"
          style={{
            width: isPortrait ? '100%' : '74%',
            padding: isPortrait ? '30px 28px' : '24px 40px',
            borderRadius: 34,
            background: 'linear-gradient(135deg, #FFFFFF 0%, #EFF8FF 55%, #ECFDF5 100%)',
            border: '2.5px solid #0284C7',
            boxShadow: '0 26px 56px rgba(2,132,199,0.18)',
            textAlign: 'center',
            transform: `translateY(${interpolate(cardSpring, [0, 1], [44, 0])}px) scale(${interpolate(
              cardSpring,
              [0, 1],
              [0.88, 1]
            )})`,
            opacity: cardSpring,
          }}
        >
          <div style={{ fontSize: isPortrait ? 24 : 20, color: '#0284C7', fontWeight: 800, marginBottom: 12 }}>
            شماره کارت مشارکت در پویش نبض امید
          </div>
          <div
            dir="ltr"
            className="font-mono-num"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isPortrait ? 18 : 22,
              fontSize: isPortrait ? 50 : 46,
              fontWeight: 800,
              letterSpacing: '0.05em',
            }}
          >
            {cardGroups.map((grp, idx) => {
              // Voiceover reads card numbers roughly between frames 105..280
              const activeStart = 105 + idx * 42;
              const isHighlighted = frame >= activeStart && frame < activeStart + 42;
              const grpScale = isHighlighted ? 1.1 : 1;
              return (
                <span
                  key={grp}
                  style={{
                    color: isHighlighted ? '#0284C7' : '#0F172A',
                    transform: `scale(${grpScale})`,
                    transition: 'color 0.15s ease',
                  }}
                >
                  {grp}
                </span>
              );
            })}
          </div>
          <div style={{ fontSize: isPortrait ? 30 : 25, fontWeight: 800, color: '#1E293B', marginTop: 12 }}>
            به نام {CAMPAIGN_CARD_INFO.ownerName}
          </div>
        </div>

        <div
          dir="rtl"
          style={{
            fontSize: isPortrait ? 24 : 20,
            color: '#475569',
            fontWeight: 800,
            textAlign: 'center',
          }}
        >
          تلگرام و بله: {CAMPAIGN_CARD_INFO.telegram} · اینستاگرام: {CAMPAIGN_CARD_INFO.instagram}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
