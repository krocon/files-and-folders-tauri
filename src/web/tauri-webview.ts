/** Stands in for `@tauri-apps/api/webview`: a page gets no paths of files dropped on it. */
interface Position {
  readonly x: number;
  readonly y: number;
}
type DragDropPayload =
  | { type: 'enter' | 'drop'; paths: string[]; position: Position }
  | { type: 'over'; position: Position }
  | { type: 'leave' };

export function getCurrentWebview(): {
  onDragDropEvent(handler: (event: { payload: DragDropPayload }) => void): Promise<() => void>;
} {
  return { onDragDropEvent: async () => () => undefined };
}
