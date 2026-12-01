import { useState } from 'react';
import { Play } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import videoSrc from '../assets/images/WhatsApp Video 2026-12-01 at 20.03.03.mp4';

export default function Video() {
  const [playing, setPlaying] = useState(false);
  const [refTitle, visTitle]  = useInView();
  const [refVideo, visVideo]  = useInView();

  return (
    <section id="video" className="section-pad bg-[#F8F9FC]">
      <div className="wrap">

        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Vidéo</p>
          <h2 className="title">
            Découvrez le centre <span>en vidéo</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Une immersion dans notre environnement de formation.
          </p>
        </div>

        <div
          ref={refVideo}
          className={`reveal-scale ${visVideo ? 'visible' : ''} max-w-4xl mx-auto`}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#061840] aspect-video group">
            {!playing && (
              <div
                className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer bg-[#0A2558]/30 hover:bg-[#0A2558]/20 transition-all"
                onClick={() => setPlaying(true)}
                role="button"
                tabIndex={0}
                aria-label="Lancer la vidéo"
                onKeyDown={e => e.key === 'Enter' && setPlaying(true)}
              >
                {/* Pulsing rings */}
                <div className="relative">
                  <div className="absolute inset-0 w-20 h-20 rounded-full bg-[#F97316]/30 animate-ping" />
                  <div className="relative w-20 h-20 rounded-full bg-[#F97316] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
                    <Play size={28} fill="white" className="text-white ml-1" />
                  </div>
                </div>
              </div>
            )}

            <video
              src={videoSrc}
              controls={playing}
              autoPlay={playing}
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
              aria-label="Vidéo de présentation ALCILE SERVICE FORMATION"
            >
              Votre navigateur ne prend pas en charge la lecture vidéo.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
