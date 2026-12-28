import type { QuerySnapshot } from "firebase/firestore";
import { Availability } from "@/models/Availability";
import { Booking } from "@/models/Booking";
import { CleaningAssignment } from "@/models/CleaningAssignment";
import { Conversation } from "@/models/Conversation";
import { DiningRequest } from "@/models/DiningRequest";
import { Message } from "@/models/Message";
import { Payment } from "@/models/Payment";
import { Room } from "@/models/Room";
import { RoomCleaning } from "@/models/RoomCleaning";
import { useLiveQuery } from "./useLiveQuery";

export { useGuestNames } from "./useGuestNames";

// Stable module-level query factories and snapshot mappers required by useLiveQuery.
const conversationsQuery = () => Conversation.recentQuery();
const mapConversations = (snapshot: QuerySnapshot) =>
  snapshot.docs.map((docSnap) => Conversation.fromSnapshot(docSnap)).sort(Conversation.needsAdminFirst);

export const useConversations = () => useLiveQuery("all", conversationsQuery, mapConversations);

const needingAdminQuery = () => Conversation.needingAdminQuery();
const mapSnapshotSize = (snapshot: QuerySnapshot) => snapshot.size;

/** Count of conversations waiting for a staff reply. Subscribes only while `enabled`. */
export const useNeedsAdminCount = (enabled: boolean) =>
  useLiveQuery(enabled ? "all" : null, needingAdminQuery, mapSnapshotSize).data ?? 0;

const messagesQuery = (conversationId: string) => Message.ofConversationQuery(conversationId);
const mapMessages = (snapshot: QuerySnapshot) =>
  snapshot.docs.map((docSnap) => Message.fromSnapshot(docSnap)).sort(Message.oldestFirst);

export const useMessages = (conversationId: string | undefined) =>
  useLiveQuery(conversationId ?? null, messagesQuery, mapMessages);

const roomsQuery = () => Room.listQuery();
const mapRooms = (snapshot: QuerySnapshot) =>
  snapshot.docs.map((docSnap) => Room.fromSnapshot(docSnap)).sort(Room.byNumber);

export const useRooms = () => useLiveQuery("all", roomsQuery, mapRooms);

const activeRoomsQuery = () => Room.activeListQuery();

/** Active rooms only: all that room service staff may read. */
export const useActiveRooms = () => useLiveQuery("active", activeRoomsQuery, mapRooms);

const roomCleaningsQuery = () => RoomCleaning.recentQuery();
const mapRoomCleanings = (snapshot: QuerySnapshot) => snapshot.docs.map((docSnap) => RoomCleaning.fromSnapshot(docSnap));

/** Cleaning submissions, newest first. */
export const useRoomCleanings = () => useLiveQuery("all", roomCleaningsQuery, mapRoomCleanings);

const cleaningAssignmentsQuery = () => CleaningAssignment.listQuery();
const mapCleaningAssignments = (snapshot: QuerySnapshot) =>
  snapshot.docs.map((docSnap) => CleaningAssignment.fromSnapshot(docSnap));

/** Who cleans which room next. */
export const useCleaningAssignments = () => useLiveQuery("all", cleaningAssignmentsQuery, mapCleaningAssignments);

const availabilityQuery = (roomId: string) => Availability.ofRoomQuery(roomId);
const mapAvailability = (snapshot: QuerySnapshot) =>
  snapshot.docs.map((docSnap) => Availability.fromSnapshot(docSnap));

export const useAvailability = (roomId: string) => useLiveQuery(roomId, availabilityQuery, mapAvailability);

const bookingsQuery = () => Booking.listQuery();
const mapBookings = (snapshot: QuerySnapshot) =>
  snapshot.docs.map((docSnap) => Booking.fromSnapshot(docSnap)).sort(Booking.soonestFirst);

export const useBookings = () => useLiveQuery("all", bookingsQuery, mapBookings);

const diningQuery = () => DiningRequest.listQuery();
const mapDiningRequests = (snapshot: QuerySnapshot) =>
  snapshot.docs.map((docSnap) => DiningRequest.fromSnapshot(docSnap)).sort(DiningRequest.newestFirst);

export const useDiningRequests = () => useLiveQuery("all", diningQuery, mapDiningRequests);

const paymentsQuery = () => Payment.listQuery();
const mapPayments = (snapshot: QuerySnapshot) =>
  snapshot.docs.map((docSnap) => Payment.fromSnapshot(docSnap)).sort(Payment.newestFirst);

export const usePayments = () => useLiveQuery("all", paymentsQuery, mapPayments);
