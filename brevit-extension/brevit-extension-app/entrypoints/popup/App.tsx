/* import { useState } from 'react';
import reactLogo from '@/assets/react.svg';
import wxtLogo from '/wxt.svg';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://wxt.dev" target="_blank">
          <img src={wxtLogo} className="logo" alt="WXT logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>WXT + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the WXT and React logos to learn more
      </p>
    </>
  );
}

*/ 


// entrypoints/popup/App.tsx
import { Settings, HelpCircle } from 'lucide-react';
import { useChatStore } from '@/store/useChatStore';
import { MessageBubble } from '@/components/chat/MessageBubble';
import { TypingIndicator } from '@/components/chat/TypingIndicator';
import { ChatInputBar } from '@/components/chat/ChatInputBar';
import { SuggestionChip } from '@/components/chat/SuggestionChip';
import { streamMockReply } from '@/lib/mockChatStream';

export default function App() {
  const { messages, isAiTyping, addMessage } = useChatStore();

  const handleSend = (text: string) => {
    addMessage({ id: crypto.randomUUID(), role: 'user', text });
    streamMockReply();
  };

  return (
    <div className="w-[400px] h-[600px] bg-surface flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <span className="font-bold text-primary-dark text-lg">ClearRead</span>
        <div className="flex gap-3 text-text-primary">
          <Settings className="w-5 h-5" />
          <HelpCircle className="w-5 h-5" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <h2 className="font-semibold text-text-primary mb-2">Ask about this page</h2>
            <p className="text-sm text-text-muted">
              I can help you understand the fine print or summarize the key points.
            </p>
          </div>
        ) : (
          messages.map((m) => <MessageBubble key={m.id} message={m} />)
        )}
        {isAiTyping && <TypingIndicator />}
      </div>

      {messages.length === 0 && (
        <div className="px-4 pb-2">
          <SuggestionChip text="Is there a deadline?" onClick={() => handleSend('Is there a deadline?')} />
        </div>
      )}

      <ChatInputBar onSend={handleSend} disabled={isAiTyping} />
    </div>
  );
}