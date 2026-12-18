import { useState, useEffect } from 'react';
import { db } from '../services/db';

/**
 * Forces a lightweight re-render whenever DatabaseService commits any change
 * (pool uploads, pool consumptions, payment requests, approvals, settings).
 */
export function useDbSync(): number {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const unsub = db.subscribe(() => {
      setTick(t => t + 1);
    });
    return () => {
      unsub();
    };
  }, []);

  return tick;
}

/**
 * The big generator pools are downloaded only when a page needs them.
 * Returns true once they are ready (pass refresh=true on admin pages to re-read the latest numbers).
 */
export function usePoolsReady(refresh = false): boolean {
  useDbSync();
  useEffect(() => {
    void db.ensurePools(refresh);
  }, [refresh]);
  return db.arePoolsLoaded();
}
