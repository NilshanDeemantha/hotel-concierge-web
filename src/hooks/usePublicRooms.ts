"use client";

import { onSnapshot, type FirestoreError } from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";
import { Room } from "@/models/Room";

type PublicRoomsState = {
  rooms: Room[];
  loading: boolean;
  error: string;
};

type Listener = (state: PublicRoomsState) => void;

let currentState: PublicRoomsState = { rooms: [], loading: true, error: "" };
let unsubscribeFirestore: (() => void) | null = null;
const listeners = new Set<Listener>();

function emit(next: PublicRoomsState) {
  currentState = next;
  listeners.forEach((listener) => listener(next));
}

function formatError(error: FirestoreError): string {
  return error.code === "permission-denied"
    ? "Live rooms are temporarily unavailable. Ask Xenia for current rooms and rates."
    : "Could not load rooms just now. Please try again.";
}

function startSubscription() {
  if (unsubscribeFirestore) return;
  emit({ ...currentState, loading: currentState.rooms.length === 0, error: "" });
  unsubscribeFirestore = onSnapshot(
    Room.activeListQuery(),
    (snapshot) => {
      const rooms = snapshot.docs.map((docSnap) => Room.fromSnapshot(docSnap)).sort(Room.byNumber);
      emit({ rooms, loading: false, error: "" });
    },
    (error) => {
      emit({ rooms: currentState.rooms, loading: false, error: formatError(error) });
    },
  );
}

function restartSubscription() {
  unsubscribeFirestore?.();
  unsubscribeFirestore = null;
  if (listeners.size > 0) startSubscription();
}

/**
 * Shared live subscription to active Firestore rooms (`active == true`), sorted by room number.
 * Uses a single underlying snapshot listener across both StayInquiryBar and RoomsShowcase.
 */
export function usePublicRooms() {
  const [state, setState] = useState<PublicRoomsState>(currentState);

  useEffect(() => {
    listeners.add(setState);
    startSubscription();
    return () => {
      listeners.delete(setState);
      if (listeners.size === 0) {
        unsubscribeFirestore?.();
        unsubscribeFirestore = null;
      }
    };
  }, []);

  const retry = useCallback(() => restartSubscription(), []);

  return { ...state, retry };
}
