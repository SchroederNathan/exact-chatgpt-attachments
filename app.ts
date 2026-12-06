import type { Answer, Result, Sources, Storage } from './app.contract.d.ts';

export const grants = [
  'device.photos photosPurpose',
  'device.camera cameraPurpose',
  'fs.read app:/data/chat.json',
  'fs.write app:/data/chat.json',
].join('\n');

const CHAT_FILE = 'app:/data/chat.json';

type PhotoItem = Result<'samplePhotos'>[number];
type MessageItem = Result<'loadMessages'>[number];
type ChatSummary = Result<'recentChats'>[number];

const SAMPLE_PHOTOS: PhotoItem[] = [
  { id: 'sample-01', src: 'assets/photos/sample-01.jpg', label: 'Coastline cliffs', badge: '' },
  { id: 'sample-02', src: 'assets/photos/sample-02.jpg', label: 'Mountain lake', badge: '' },
  { id: 'sample-03', src: 'assets/photos/sample-03.jpg', label: 'Pink blossoms', badge: '0:18' },
  { id: 'sample-04', src: 'assets/photos/sample-04.jpg', label: 'Waterfall mist', badge: '' },
  { id: 'sample-05', src: 'assets/photos/sample-05.jpg', label: 'Leaf veins', badge: '0:10' },
  { id: 'sample-06', src: 'assets/photos/sample-06.jpg', label: 'Evening red flowers', badge: '' },
  { id: 'sample-07', src: 'assets/photos/sample-07.jpg', label: 'Studio portrait 1', badge: '' },
  { id: 'sample-08', src: 'assets/photos/sample-08.jpg', label: 'Studio portrait 2', badge: '0:31' },
  { id: 'sample-09', src: 'assets/photos/sample-09.jpg', label: 'Studio portrait 3', badge: '0:12' },
  { id: 'sample-10', src: 'assets/photos/sample-10.jpg', label: 'Architectural light', badge: '' },
  { id: 'sample-11', src: 'assets/photos/sample-11.jpg', label: 'Warm sunset frame', badge: '' },
  { id: 'sample-12', src: 'assets/photos/sample-12.jpg', label: 'Minimal desk shot', badge: '' },
];

const RECENT_CHATS: ChatSummary[] = [
  { id: 'new', title: 'New Chat' },
  { id: 'testflight', title: 'Audit TestFlight review risk' },
  { id: 'gym', title: 'Gym week planner' },
  { id: 'mixer', title: 'Choose a Stand Mixer' },
  { id: 'gifts', title: 'Christmas Gift Ideas' },
  { id: 'appletv', title: 'Improve Apple TV Startup Time' },
];

const loadAllMessages = (storage: Storage): Promise<MessageItem[]> =>
  storage.fs.readFile(CHAT_FILE).then(
    (bytes) => JSON.parse(new TextDecoder().decode(bytes)),
    (error) => {
      if (error.code === 'ENOENT') return [];
      throw error;
    },
  );

const saveAllMessages = async (storage: Storage, messages: MessageItem[]) => {
  await storage.fs.atomicWriteFile(
    CHAT_FILE,
    new TextEncoder().encode(JSON.stringify(messages)),
  );
  return { ok: true as const };
};

function buildReply(body: string, photoCount: number): string {
  if (photoCount > 0 && body.length > 0) {
    return `Received ${photoCount} ${photoCount === 1 ? 'photo' : 'photos'} with "${body}". Ready to inspect details or suggest edits.`;
  }
  if (photoCount > 0) {
    return `Got ${photoCount} ${photoCount === 1 ? 'attached photo' : 'attached photos'}. Ask anything about what is in the frame.`;
  }
  return `Here is a quick starting outline for "${body}". Attach a photo or capture one from the + menu to add visual context.`;
}

const sources: Sources = {
  samplePhotos: () => SAMPLE_PHOTOS,
  recentChats: () => RECENT_CHATS,
  loadMessages: async ([chatId], _store, storage) => {
    const all = await loadAllMessages(storage);
    return all.filter((m) => m.chatId === chatId);
  },
  sendMessage: async ([chatId, body, photoSrcs], _store, storage) => {
    const all = await loadAllMessages(storage);
    const trimmed = body.trim();
    if (!trimmed && photoSrcs.length === 0) return { ok: true as const };
    const baseId = all.length + 1;
    const userMessage: MessageItem = {
      id: `m-${baseId}`,
      chatId,
      role: 'user',
      body: trimmed,
      photos: photoSrcs,
    };
    const assistantMessage: MessageItem = {
      id: `m-${baseId + 1}`,
      chatId,
      role: 'assistant',
      body: buildReply(trimmed, photoSrcs.length),
      photos: [],
    };
    return saveAllMessages(storage, [...all, userMessage, assistantMessage]);
  },
  clearChat: async ([chatId], _store, storage) => {
    const all = await loadAllMessages(storage);
    return saveAllMessages(
      storage,
      all.filter((m) => m.chatId !== chatId),
    );
  },
};

export const answer: Answer = (source, args, store, storage, native) =>
  sources[source](args, store, storage, native);
