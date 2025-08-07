import React from 'react';
import { ExternalLink } from 'lucide-react';

const ChannelCard = ({ channel, isDetailed = false }) => {
  const {
    name,
    category,
    accentColor,
    accentColorHex,
    subscribers,
    description,
    youtubeUrl,
    logo,
    banner,
    content
  } = channel;

  return (
    <div 
      className={`channel-card group relative overflow-hidden ${
        isDetailed ? 'col-span-1 lg:col-span-2' : ''
      }`}
      style={{
        '--accent-color': accentColorHex,
      }}
    >
      {/* Glowing border effect */}
      <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-${accentColor} to-${accentColor} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
      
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
            <img 
              src={logo} 
              alt={`${name} logo`}
              className="w-full h-full object-cover"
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
            <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full bg-${accentColor} text-white`}>
              {category}
            </span>
            <span className="text-xs text-gray-400">{subscribers} subscribers</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Content list for detailed view */}
        {isDetailed && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-white mb-2">Content Includes:</h4>
            <ul className="space-y-1">
              {content.map((item, index) => (
                <li key={index} className="text-sm text-gray-400 flex items-center">
                  <span className={`w-1 h-1 rounded-full bg-${accentColor} mr-2`}></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Subscribe Button */}
        <div className="text-center">
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center space-x-2 px-4 py-2 bg-${accentColor} text-white font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 group-hover:animate-glow text-sm`}
          >
            <span>Subscribe</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ChannelCard;
