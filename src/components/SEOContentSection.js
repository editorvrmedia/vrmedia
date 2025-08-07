import React from 'react';
import { motion } from 'framer-motion';

const SEOContentSection = () => {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-16 bg-vr-dark"
    >
      <div className="container-custom">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-6">
            Latest Entertainment News & Lifestyle Trends
          </h2>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-8">
            Stay updated with the latest cinema updates, exclusive celebrity interviews 2025, 
            trending travel vlogs, and lifestyle content from India's premier entertainment portal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-vr-darker p-6 rounded-lg"
          >
            <h3 className="text-xl font-bold text-white mb-4">Cinema Updates & Movie News</h3>
            <p className="text-gray-300 mb-4">
              Get the latest movie updates, box office collections, and cinema news from Bollywood 
              and regional film industries. Stay ahead with exclusive insights and reviews.
            </p>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>• Latest movie releases and reviews</li>
              <li>• Box office collections and trends</li>
              <li>• Film industry insights and analysis</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-vr-darker p-6 rounded-lg"
          >
            <h3 className="text-xl font-bold text-white mb-4">Celebrity Interviews 2025</h3>
            <p className="text-gray-300 mb-4">
              Exclusive celebrity interviews featuring Bollywood stars, influencers, and 
              entertainment personalities. Get behind-the-scenes insights and personal stories.
            </p>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>• Exclusive celebrity conversations</li>
              <li>• Behind-the-scenes content</li>
              <li>• Personal stories and insights</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-vr-darker p-6 rounded-lg"
          >
            <h3 className="text-xl font-bold text-white mb-4">Travel & Lifestyle Vlogs</h3>
            <p className="text-gray-300 mb-4">
              Explore India and beyond through our travel vlogs and lifestyle content. 
              Discover trending destinations, food experiences, and lifestyle trends.
            </p>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>• Travel destinations and guides</li>
              <li>• Food and culinary experiences</li>
              <li>• Lifestyle trends and tips</li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Public Opinions & Entertainment Discussions
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Join the conversation with our public opinions section featuring trending topics, 
            entertainment discussions, and community engagement on the latest lifestyle trends 
            and entertainment news in India.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default SEOContentSection;
