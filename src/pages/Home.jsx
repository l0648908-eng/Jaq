import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Music, Apple, Youtube, Cloud, Waves, Package, Video, Instagram } from 'lucide-react';

const SpotifyIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
  </svg>
);

const AppleMusicIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

const YouTubeMusicIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228 18.228 15.432 18.228 12 15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/>
  </svg>
);

const SoundCloudIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M7 17.939h-1v-8.068c.308-.231.639-.429 1-.566v8.634zm3 0h1v-9.224c-.229.265-.443.548-.621.857l-.379-.184v8.551zm-2 0h1v-8.848c-.508-.079-.623-.05-1-.01v8.858zm-4 0h1v-7.02c-.312.458-.555.971-.692 1.535l-.308-.182v5.667zm-3-5.25c-.606.547-1 1.354-1 2.268 0 .914.394 1.721 1 2.268v-4.536zm18.879-.671c-.204-2.837-2.404-5.079-5.117-5.079-1.022 0-1.964.328-2.762.877v10.123h9.089c1.607 0 2.911-1.393 2.911-3.106 0-2.233-2.168-3.772-4.121-2.815zm-16.879-.027c-.302-.024-.526-.03-1 .122v5.689h1v-5.811z"/>
  </svg>
);

const TidalIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M12 4L8 8L4 4L0 8L4 12L8 8L12 12L16 8L20 12L24 8L20 4L16 8L12 4ZM12 12L8 16L12 20L16 16L12 12Z"/>
  </svg>
);

const AmazonMusicIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8" fill="currentColor">
    <text x="12" y="42" fontSize="28" fontWeight="500" fontFamily="Arial, sans-serif">music</text>
    <path d="M20 65 Q50 80 75 60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none"/>
    <path d="M75 60 L80 55 M75 60 L80 65" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const streamingPlatforms = [
  { name: 'Spotify', url: 'https://open.spotify.com/artist/5xc2df1gjAyfPCbxAlpDAN?si=db9Hja8MT6iZfet2qqUKPg', Icon: SpotifyIcon },
  { name: 'Apple Music', url: 'https://music.apple.com/us/artist/jaquarious-indie/1853684947', Icon: AppleMusicIcon },
  { name: 'YouTube Music', url: 'https://music.youtube.com/channel/UChOWlyOzQWnfZwJVWUb44qA', Icon: YouTubeMusicIcon },
  { name: 'SoundCloud', url: 'https://soundcloud.com/jaqthegoat', Icon: SoundCloudIcon },
  { name: 'Tidal', url: 'https://tidal.com/artist/70003412', Icon: TidalIcon },
  { name: 'Amazon Music', url: 'https://music.amazon.com/artists/B0G2PVGXTH/jaquarious-indie', Icon: AmazonMusicIcon },
];

const socials = [
  { name: 'YouTube', url: 'https://www.youtube.com/@Jaquezisthegoatforeverandever', Icon: YouTubeIcon },
  { name: 'TikTok', url: 'https://www.tiktok.com/@jaqtheindiemusician', Icon: TikTokIcon },
  { name: 'Instagram', url: 'https://www.instagram.com/jaquez.the.goat/', Icon: InstagramIcon },
];

export default function Home() {
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      container.style.setProperty('--mouse-x', `${e.clientX}px`);
      container.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-[#0A0510] text-white overflow-hidden"
      style={{ '--mouse-x': '50vw', '--mouse-y': '50vh' }}
    >
      {/* CSS-based animated background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/50 via-[#0A0510] to-violet-950/30" />
        
        {/* Interactive mouse-following glow */}
        <div 
          className="pointer-events-none fixed w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, rgba(139, 92, 246, 0.2) 40%, transparent 70%)',
            left: 'var(--mouse-x)',
            top: 'var(--mouse-y)',
            transform: 'translate(-50%, -50%)',
            transition: 'left 0.15s ease-out, top 0.15s ease-out',
          }}
        />
        <div 
          className="pointer-events-none fixed w-[350px] h-[350px] rounded-full blur-[80px]"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.5) 0%, transparent 70%)',
            left: 'var(--mouse-x)',
            top: 'var(--mouse-y)',
            transform: 'translate(-50%, -50%)',
            transition: 'left 0.1s ease-out, top 0.1s ease-out',
          }}
        />
        
        {/* Animated gradient orbs using CSS animations */}
        <div className="absolute w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none animate-float-1" />
        <div className="absolute w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none animate-float-2" />
        <div className="absolute w-[500px] h-[500px] bg-purple-500/8 rounded-full blur-[130px] pointer-events-none animate-float-3" />
        
        {/* Static ambient glows */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-500/10 rounded-full blur-[128px]" />
        
        {/* CSS particle dots */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-purple-400/30"
              style={{
                width: `${2 + (i % 3) * 2}px`,
                height: `${2 + (i % 3) * 2}px`,
                left: `${(i * 5) % 100}%`,
                top: `${(i * 7) % 100}%`,
                animation: `particle ${8 + (i % 5) * 2}s ease-in-out infinite ${i * 0.3}s`,
              }}
            />
          ))}
        </div>
        
        <style>{`
          @keyframes float-1 {
            0%, 100% { transform: translate(10%, 20%); }
            25% { transform: translate(60%, 30%); }
            50% { transform: translate(40%, 60%); }
            75% { transform: translate(20%, 40%); }
          }
          @keyframes float-2 {
            0%, 100% { transform: translate(70%, 60%); }
            25% { transform: translate(30%, 40%); }
            50% { transform: translate(50%, 20%); }
            75% { transform: translate(80%, 50%); }
          }
          @keyframes float-3 {
            0%, 100% { transform: translate(40%, 10%); }
            25% { transform: translate(20%, 70%); }
            50% { transform: translate(70%, 50%); }
            75% { transform: translate(50%, 30%); }
          }
          @keyframes particle {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
            50% { transform: translateY(-30px) translateX(10px); opacity: 0.6; }
          }
          .animate-float-1 { animation: float-1 20s ease-in-out infinite; }
          .animate-float-2 { animation: float-2 25s ease-in-out infinite; }
          .animate-float-3 { animation: float-3 22s ease-in-out infinite; }
          .animate-particle { animation: particle 8s ease-in-out infinite; }
        `}</style>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center"
          >
            {/* Main Name */}
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-300 bg-clip-text text-transparent">
                JAQUARIOUS
              </span>
              <br />
              <span className="text-white/90">INDIE</span>
            </h1>


          </motion.div>
        </section>

        {/* Streaming Platforms */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white/90">
                Stream Everywhere
              </h2>
              <p className="text-purple-200/50 font-light">
                Listen to the music on your favorite platform
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {streamingPlatforms.map((platform, index) => (
                <motion.a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-violet-900/10 border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/5 to-violet-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex flex-col items-center gap-3">
                    <div className="text-purple-300 group-hover:text-purple-200 transition-colors">
                      <platform.Icon />
                    </div>
                    <span className="font-semibold text-white/80 group-hover:text-white transition-colors">
                      {platform.name}
                    </span>
                    <ExternalLink className="w-4 h-4 text-purple-400/50 group-hover:text-purple-400 transition-colors" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section className="py-24 px-6">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white/90">
                Stay Connected
              </h2>
              <p className="text-purple-200/50 font-light">
                Follow for updates, behind the scenes & more
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {socials.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex items-center gap-4 px-8 py-5 rounded-full bg-gradient-to-r from-purple-600/20 to-violet-600/20 border border-purple-500/20 hover:border-purple-400/40 hover:from-purple-600/30 hover:to-violet-600/30 transition-all duration-300 w-full sm:w-auto justify-center"
                >
                  <div className="text-purple-300 group-hover:text-purple-200 transition-colors">
                    <social.Icon />
                  </div>
                  <span className="font-semibold text-lg text-white/90">{social.name}</span>
                  <ExternalLink className="w-4 h-4 text-purple-400/50 group-hover:text-purple-400 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg font-bold bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent mb-2">
              JAQUARIOUS INDIE
            </p>
            <p className="text-purple-200/40 text-xs tracking-widest">
              © {new Date().getFullYear()}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}