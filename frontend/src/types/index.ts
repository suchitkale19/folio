export type Status = 'ready' | 'processing' | 'failed'
export interface Section { title: string; page: number; text: string }
export interface Doc { id: string; name: string; size: number; pages: number; uploaded: string; opened: string; status: Status; type: string; tone: string; sections: Section[] }
export interface Cite { docId: string; page: number }
export interface Msg { id: string; role: 'user' | 'assistant'; text: string; cites?: Cite[] }
export interface Activity { id: string; kind: 'upload' | 'open' | 'chat'; docId: string; label: string; at: string }
