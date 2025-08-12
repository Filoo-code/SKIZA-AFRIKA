
import { useState, useEffect } from 'react';
import { Music, Heart, Volume, Headphones, User, Award, Globe } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface CeoInfo {
  name: string;
  title: string;
  bio: string;
  photo_url?: string;
}

const AboutPage = () => {
  const [ceoInfo, setCeoInfo] = useState<CeoInfo | null>(null);

  useEffect(() => {
    fetchCeoInfo();
  }, []);

  const fetchCeoInfo = async () => {
    try {
      const { data, error } = await supabase
        .from('ceo_info')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching CEO info:', error);
        return;
      }

      if (data) {
        setCeoInfo(data);
      }
    } catch (error) {
      console.error('Error fetching CEO info:', error);
    }
  };

  return (
    <div className="min-h-screen pb-32 pt-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-primary via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              SKIZA AFRIKA
            </span>
          </h1>
          <p className="text-2xl text-primary mb-4">Your rhythm, your doba</p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Where the heartbeat of Africa meets the digital age. 
            Experience the continent's musical soul through our sophisticated platform.
          </p>

          {/* Animated waveform */}
          <div className="flex justify-center space-x-2 mt-8">
            {[...Array(16)].map((_, i) => (
              <div
                key={i}
                className="waveform-bar w-1"
                style={{
                  height: `${Math.random() * 50 + 20}px`,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>
        </div>

        {/* CEO Section */}
        <section className="glass-panel p-8 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-6">Meet Our Visionary</h2>
            
            {/* Photo Section */}
            <div className="photo-container mb-6">
              {ceoInfo?.photo_url ? (
                <img 
                  src={ceoInfo.photo_url} 
                  alt={ceoInfo.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="photo-placeholder">
                  <User className="w-16 h-16 text-muted-foreground" />
                </div>
              )}
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {ceoInfo?.name || 'Loading...'}
            </h3>
            <p className="text-primary text-lg mb-4">
              {ceoInfo?.title || 'Loading...'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {ceoInfo?.bio || 'Loading CEO information...'}
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Award className="w-8 h-8 text-primary" />
                <div>
                  <h4 className="text-foreground font-semibold">Innovation Leader</h4>
                  <p className="text-muted-foreground text-sm">Pioneering sophisticated digital platforms</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Globe className="w-8 h-8 text-blue-400" />
                <div>
                  <h4 className="text-foreground font-semibold">Global Impact</h4>
                  <p className="text-muted-foreground text-sm">Connecting African culture to the world</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Music className="w-8 h-8 text-purple-400" />
                <div>
                  <h4 className="text-foreground font-semibold">Cultural Advocate</h4>
                  <p className="text-muted-foreground text-sm">Preserving and promoting African musical heritage</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="glass-panel p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Under {ceoInfo?.name || 'our leadership'}, Skiza Afrika represents more than a music platform – 
                it's a celebration of African musical heritage and innovation. We bridge traditional 
                rhythms with contemporary sounds, creating a space where every beat tells a story 
                of culture, passion, and identity.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From the pulsating energy of Afrobeats to the soulful melodies of Highlife, 
                from the infectious grooves of Amapiano to the storytelling tradition of Bongo Flava – 
                we honor the diversity that makes African music extraordinary.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-purple-400/20 rounded-2xl p-8 backdrop-blur-sm">
                <div className="bg-card/20 rounded-xl p-6 backdrop-blur-sm">
                  <Music className="w-16 h-16 text-primary mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">What We Stand For</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-panel p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-red-400/20 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                <Heart size={24} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Authenticity</h3>
              <p className="text-muted-foreground text-sm">
                Preserving the authentic sound and spirit of African music while embracing innovation.
              </p>
            </div>

            <div className="glass-panel p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                <Volume size={24} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Amplification</h3>
              <p className="text-muted-foreground text-sm">
                Giving African artists and their stories the global platform they deserve.
              </p>
            </div>

            <div className="glass-panel p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                <Headphones size={24} className="text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Connection</h3>
              <p className="text-muted-foreground text-sm">
                Connecting listeners worldwide to the rhythms that move the African continent.
              </p>
            </div>
          </div>
        </section>

        {/* Cultural Note */}
        <section className="glass-panel p-8 mb-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">The Meaning of "Doba"</h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              "Doba" represents time, moment, and rhythm in various African languages. 
              It's the perfect word to capture how music moves through time and space, 
              connecting generations and cultures. Your rhythm, your doba – your music, your moment.
            </p>
          </div>
        </section>

        {/* Contact/Footer */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Join the Movement</h2>
          <p className="text-muted-foreground mb-6">
            Be part of the sophisticated musical journey. Discover, connect, and celebrate 
            the sounds that define a continent.
          </p>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Made with ❤️ for the love of African music by Filotech Corporation
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
