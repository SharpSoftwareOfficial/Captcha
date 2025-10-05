import { useState, useEffect } from 'react';

// Hook to check if the component is mounted on the client side.
const useIsClient = (): boolean => {
  const [isClient, setIsClient] = useState(false);

  // useEffect runs only on the client, setting the flag to true.
  useEffect(() => {
    setIsClient(true);
  }, []); // Runs only on the initial mount.

  return isClient;
};

export default useIsClient;