import React, { memo } from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import SEOOptimizedImage from './SEOOptimizedImage';

const ChannelCard = memo(({ channel, isDetailed = false }) => {
  const {
    name,
    category,
    accentColorHex,
    subscribers,
    description,
    youtubeUrl,
    logo,
    banner
  } = channel;

  return (
    <motion.div 
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`channel-card group relative overflow-hidden ${
        isDetailed ? 'col-span-1 lg:col-span-2' : ''
      }`}
      style={{
        '--accent-color': accentColorHex,
      }}
    >
      {/* Glowing border effect */}
      <div 
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, ${accentColorHex}, ${accentColorHex})` }}
      ></div>
      
      {/* Background image for detailed view */}
      {isDetailed && (
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${banner})` }}
        ></div>
      )}
      
      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-800 flex items-center justify-center shadow-lg mx-auto mb-3">
            <SEOOptimizedImage 
              src={logo} 
              alt={`${name} - ${category} channel logo for entertainment and lifestyle content`}
              className="w-full h-full object-cover"
              width={48}
              height={48}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="w-full h-full bg-gray-700 flex items-center justify-center text-white text-sm font-bold" style={{display: 'none'}}>
              {name.split(' ').map(word => word[0]).join('')}
            </div>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">{name}</h3>
          <div className="flex items-center justify-center space-x-2 mb-3">
            <span 
              className="inline-block px-2 py-1 text-xs font-medium rounded-full text-white"
              style={{ backgroundColor: accentColorHex }}
            >
              {category}
            </span>
            <span className="text-xs text-gray-400">{subscribers} subscribers</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3">
          {description}
        </p>





        {/* Subscribe Button */}
        <div className="text-center">
          <motion.a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-4 py-2 text-white font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-300 text-sm"
            style={{ backgroundColor: accentColorHex }}
          >
            <span>Subscribe</span>
            <motion.div
              whileHover={{ x: 2 }}
              transition={{ duration: 0.2 }}
            >
              <ExternalLink size={14} />
            </motion.div>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
});

ChannelCard.displayName = 'ChannelCard';
export default ChannelCard;
