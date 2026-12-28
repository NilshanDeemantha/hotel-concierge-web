/** The upload of the current video; `videoId` names the file in Storage and the submission. */
export type CleaningUpload = { videoId: string; state: "uploading" | "done" | "failed"; percent: number };
