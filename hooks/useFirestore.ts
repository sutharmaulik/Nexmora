"use client";

import { useEffect, useState } from "react";
import { subscribeCollection } from "@/services/firestore";
import type { QueryConstraint } from "firebase/firestore";

export function useFirestoreCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[] = []
) {
  const [data, setData] = useState<(T & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    if (!collectionName) {
      setLoading(false);
      return;
    }
    try {
      const unsub = subscribeCollection<T>(
        collectionName,
        (items) => {
          setData(items);
          setLoading(false);
        },
        constraints
      );
      return unsub;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load data");
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collectionName]);

  return { data, loading, error };
}
