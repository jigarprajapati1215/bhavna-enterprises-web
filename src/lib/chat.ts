import { MAX_ANSWER, MAX_MESSAGES, type ChatError, type ChatEvent, type ChatMessage, type Lang } from '../data/chat';

/** The most recent part of the chat that fits the server's limits, starting with a question. */
function recent(messages: ChatMessage[]): ChatMessage[] {
  const last = messages
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_ANSWER) }));
  return last.slice(last.findIndex((m) => m.role === 'user'));
}

/**
 * Sends the chat and calls `onText` with each piece of the reply as it arrives.
 * Resolves to an error code, or null when the reply is complete.
 */
export async function askAssistant(
  messages: ChatMessage[],
  lang: Lang,
  onText: (text: string) => void,
  signal: AbortSignal,
): Promise<ChatError | null> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: recent(messages), lang }),
      signal,
    });
    if (response.status === 429) return 'busy';
    // A host without the chat server answers with the website's HTML instead.
    if (!response.ok || !response.headers.get('content-type')?.includes('ndjson')) return 'unavailable';

    const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = '';
    let answered = false;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return answered ? null : 'unavailable';
      const lines = (buffer + value).split('\n');
      buffer = lines.pop()!;
      for (const line of lines) {
        const event = JSON.parse(line) as ChatEvent;
        if ('error' in event) return event.error;
        answered = true;
        onText(event.text);
      }
    }
  } catch {
    return 'unavailable';
  }
}
