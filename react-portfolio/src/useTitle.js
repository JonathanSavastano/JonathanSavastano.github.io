import { useEffect } from 'react';

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} - Jonathan Savastano` : 'Jonathan Savastano - Portfolio';
  }, [title]);
}
