import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useVirtualizer } from '@tanstack/react-virtual';
import sortBy from 'lodash/sortBy';
import ArticleItem from './ArticleItem';

const ArticleList = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const parentRef = useRef(null);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const { data: topStoriesIds } = await axios.get(
          'https://hacker-news.firebaseio.com/v0/topstories.json'
        );
        
        const top500Ids = topStoriesIds.slice(0, 500);
        
        // Phase 2: Parallel fetching using Promise.all
        const fetchPromises = top500Ids.map(id => 
          axios.get(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
            .then(res => res.data)
            .catch(err => {
              console.error(`Failed to fetch story ${id}`, err);
              return null;
            })
        );
        
        const fetchedStories = await Promise.all(fetchPromises);
        const validStories = fetchedStories.filter(story => story !== null);
        
        // Use sortBy as required
        const sortedStories = sortBy(validStories, [(story) => -(story.score || 0)]);
        
        setStories(sortedStories);
      } catch (error) {
        console.error('Error fetching stories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStories();
  }, []);

  // Virtualizer setup
  const rowVirtualizer = useVirtualizer({
    count: stories.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 100, // Estimated pixel height of each item
    overscan: 5,
  });

  if (loading) {
    return <div className="loading">Loading stories...</div>;
  }

  return (
    <div 
      ref={parentRef} 
      className="article-list-container virtualized-container" 
      data-testid="article-list"
      style={{
        height: '600px',
        overflow: 'auto',
      }}
    >
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const story = stories[virtualRow.index];
          return (
            <div
              key={virtualRow.index}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <ArticleItem item={story} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ArticleList;
