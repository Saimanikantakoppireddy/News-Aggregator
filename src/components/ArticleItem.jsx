import React, { useMemo } from 'react';
import { format } from 'date-fns';
import get from 'lodash/get'; // Cherry-picked lodash

const ArticleItem = React.memo(({ item }) => {
  if (!item) return null;

  // Use useMemo to avoid recomputing date string on every render (though React.memo might prevent re-renders, it's good practice)
  const dateFormatted = useMemo(() => {
    return format(new Date(get(item, 'time', 0) * 1000), 'MMMM do, yyyy h:mm:ss a');
  }, [item.time]);

  // Removed heavyCompute for optimized version

  return (
    <div className="article-item" data-testid="article-item">
      <h3>
        <a href={get(item, 'url')} target="_blank" rel="noopener noreferrer">
          {get(item, 'title')}
        </a>
      </h3>
      <div className="article-meta">
        <span>By {get(item, 'by')}</span>
        <span> | Score: {get(item, 'score')}</span>
        <span> | {dateFormatted}</span>
      </div>
    </div>
  );
});

export default ArticleItem;
