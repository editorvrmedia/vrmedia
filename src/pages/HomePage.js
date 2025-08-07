import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { channels, updateChannelSubscribers } from '../data/channels';
import ChannelCard from '../components/ChannelCard';
import { useYouTubeStats } from '../hooks/useYouTubeStats';

const HomePage = () => {
  const { channelStats, loading, error, usingFallback, refreshStats } = useYouTubeStats();
  
  console.log('HomePage: channelStats:', channelStats);
  console.log('HomePage: loading:', loading);
  console.log('HomePage: error:', error);
  
  // Update channels with real API data
  const updatedChannels = updateChannelSubscribers(channelStats);
  console.log('HomePage: updatedChannels:', updatedChannels);
  
  // Calculate total stats
  const totalSubscribers = Object.values(channelStats).reduce((sum, stats) => sum + (stats.subscriberCount || 0), 0);
  const totalVideos = Object.values(channelStats).reduce((sum, stats) => sum + (stats.videoCount || 0), 0);
  const totalViews = Object.values(channelStats).reduce((sum, stats) => sum + (stats.viewCount || 0), 0);
  
  console.log('HomePage: Total stats - Subscribers:', totalSubscribers, 'Videos:', totalVideos, 'Views:', totalViews);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M+`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K+`;
    } else {
      return `${num}+`;
    }
  };

  return (
    <>
      <Helmet>
        <title>VR Media Network - Creating Stories. Sharing Moments.</title>
        <meta name="description" content="VR Media Network manages multiple YouTube channels in cooking, spirituality, wellness, and storytelling. Join our community of content creators and viewers." />
        <meta name="keywords" content="VR Media Network, YouTube channels, cooking, spirituality, wellness, storytelling, content creation" />
        <link rel="canonical" href="https://vrmedianetwork.com/" />
        
        {/* Open Graph */}
        <meta property="og:title" content="VR Media Network - Creating Stories. Sharing Moments." />
        <meta property="og:description" content="VR Media Network manages multiple YouTube channels in cooking, spirituality, wellness, and storytelling." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://vrmedianetwork.com/" />
        <meta property="og:image" content="https://vrmedianetwork.com/og-image.jpg" />
        <meta property="og:site_name" content="VR Media Network" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="VR Media Network - Creating Stories. Sharing Moments." />
        <meta name="twitter:description" content="VR Media Network manages multiple YouTube channels in cooking, spirituality, wellness, and storytelling." />
        <meta name="twitter:image" content="https://vrmedianetwork.com/twitter-image.jpg" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-vr-dark via-vr-darker to-vr-dark overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-vr-red/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-vr-blue/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-vr-pink/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-6 animate-fade-in">
              VR Media Network
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 mb-8 animate-slide-up">
              Creating Stories. Sharing Moments.
            </p>
            <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              We manage multiple YouTube channels across diverse niches, bringing you quality content 
              that inspires, educates, and entertains audiences worldwide.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/channels" className="btn-primary inline-flex items-center space-x-2">
                <span>Explore Our Channels</span>
                <ArrowRight size={20} />
              </Link>
              <button className="btn-secondary inline-flex items-center space-x-2">
                <Play size={20} />
                <span>Watch Our Story</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Channel Showcase Section */}
      <section className="py-16 bg-vr-darker">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
              Our Channels
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Discover our diverse collection of YouTube channels, each offering unique content 
              tailored to different interests and passions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {updatedChannels.map((channel) => (
              <ChannelCard key={channel.id} channel={channel} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/channels" className="btn-secondary inline-flex items-center space-x-2">
              <span>View All Channels</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-vr-dark">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">5</div>
              <div className="text-gray-400">YouTube Channels</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {loading ? '...' : formatNumber(totalSubscribers)}
              </div>
              <div className="text-gray-400">Total Subscribers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {loading ? '...' : formatNumber(totalVideos)}
              </div>
              <div className="text-gray-400">Videos Created</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {loading ? '...' : formatNumber(totalViews)}
              </div>
              <div className="text-gray-400">Views Generated</div>
            </div>
          </div>
          
        </div>
      </section>
    </>
  );
};

export default HomePage;
