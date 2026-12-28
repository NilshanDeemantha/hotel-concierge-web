import type { CleaningStatus } from "@/types/admin";

export const formatVideoClock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export const CLEANING_TEXT = {
  room: (number: string) => `Room ${number}`,
  statuses: {
    submitted: "Waiting for check",
    approved: "Approved",
    sent_back: "Sent back",
  } as Record<CleaningStatus, string>,

  // Staff: room list
  noRooms: "There are no active rooms.",
  searchPlaceholder: "Search room # or name…",
  searchLabel: "Search rooms",
  noMatch: "No rooms match your search.",
  roomStates: {
    redo: "Clean again",
    guest_left: "Guest left",
    occupied: "Guest staying",
    empty: "Empty",
  },
  neverCleaned: "No cleaning sent yet",
  lastCleaned: (when: string, status: string) => `Last cleaned ${when} · ${status}`,
  adminNote: "Admin note",
  cleanAction: "Clean this room",

  // Staff: checklist and video
  back: "All rooms",
  leaveWarning: "Your video has not been sent. Leave and lose it?",
  checklistTitle: "1. Checklist",
  checklistProgress: (done: number, total: number) => `${done} of ${total} done`,
  videoTitle: "2. Video of the room",
  videoHint:
    "Film for 30 seconds to 2 minutes. Walk slowly and show the bed, bathroom, floor and bins. No sound is recorded.",
  recordAction: "Record video",
  openingCamera: "Opening the camera…",
  livePreview: "Live camera picture",
  clock: (seconds: number, max: number) => `${formatVideoClock(seconds)} / ${formatVideoClock(max)}`,
  stopIn: (seconds: number) => `Stop (in ${seconds} s)`,
  stopAction: "Stop",
  cancelRecording: "Cancel",
  recorded: (seconds: number) => `Your video (${formatVideoClock(seconds)})`,
  uploadAction: "Upload video",
  recordAgain: "Record again",
  uploading: (percent: number) => `Uploading… ${percent}%`,
  uploadProgress: "Upload progress",
  uploaded: "Video uploaded",
  uploadFailed: "The upload failed. Your video is still here. Check the connection and try again.",
  retryUpload: "Try upload again",
  submitAction: "Send to admin",
  submitting: "Sending…",
  submitNeeds: {
    both: "Tick every item and upload a video to send.",
    checklist: "Tick every item to send.",
    video: "Upload a video to send.",
  },
  submitted: (number: string) => `Room ${number} was sent to the admin.`,
  submitFailed: "Could not send this room. Please try again.",

  // Recorder problems
  cameraDenied:
    "The camera is blocked. Allow the camera for this site in your browser settings, then try again.",
  cameraMissing: "No camera was found on this device.",
  cameraBusy: "The camera is being used by another app. Close that app, then try again.",
  cameraUnsupported: "This browser cannot record video. Open this page in an up-to-date Safari or Chrome.",
  interrupted: "The recording was interrupted. Please record again and keep this page open.",
  tooLarge: "This video is too large to upload. Please record a shorter one.",

  // Admin: review
  empty: "No cleaned rooms have been sent yet.",
  emptyFilter: "No cleaned rooms match this filter.",
  filterLabel: "Filter by status",
  all: "All",
  sentBy: (name: string, when: string) => `${name} · ${when}`,
  checklistDone: (count: number) => `${count} checklist items ticked`,
  reportedLength: (clock: string) => `Video length reported by the phone: ${clock}`,
  watchAction: "Watch video",
  openingVideo: "Opening video…",
  videoGone: "This video is no longer stored. Videos are deleted after 30 days.",
  videoFailed: "Could not open the video. Please try again.",
  approveAction: "Approve",
  sendBackAction: "Send back",
  noteLabel: "What needs to be cleaned again?",
  confirmSendBack: "Send back to staff",
  cancel: "Cancel",
  approvedToast: (number: string) => `Room ${number} approved.`,
  sentBackToast: (number: string) => `Room ${number} sent back to staff.`,
  reviewFailed: "Could not save your decision. Please try again.",
  reviewedBy: (status: string, name: string, when: string) => `${status} by ${name} · ${when}`,
} as const;
