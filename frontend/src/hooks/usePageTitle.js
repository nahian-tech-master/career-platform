import { useEffect } from 'react';

/**
 * Hook to update page title
 */
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | Career Platform`;
  }, [title]);
};

export default usePageTitle;
