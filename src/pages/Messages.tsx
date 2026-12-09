import { useState } from 'react';
import {
  BarChart3,
  Facebook,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Instagram,
  MessageCircle,
  Music2,
  Paperclip,
  Send,
  Smile,
} from 'lucide-react';
import { conversations, productImages } from '@/lib/creatorData';

function ChannelAvatar({ channel }: { channel: string }) {
  if (channel === 'Instagram') {
    return <span className="creator-message-avatar creator-social-instagram"><Instagram size={24} /></span>;
  }
  if (channel === 'Facebook') {
    return <span className="creator-message-avatar creator-social-facebook"><Facebook size={24} fill="currentColor" /></span>;
  }
  if (channel === 'WhatsApp') {
    return <span className="creator-message-avatar creator-social-whatsapp"><MessageCircle size={24} /></span>;
  }
  return <span className="creator-message-avatar creator-social-tiktok"><Music2 size={24} /></span>;
}

function ConversationList({ selected, onSelect }: { selected: string; onSelect: (channel: string) => void }) {
  return (
    <div className="creator-conversation-list">
      <div className="flex items-center justify-between">
        <h1 className="text-[18px] font-bold text-[#111553]">Conversations</h1>
        <button className="creator-add-conversation" aria-label="New conversation">+</button>
      </div>
      <div className="mt-4 flex gap-1.5">
        {['All 4', 'Instagram', 'Facebook', 'WhatsApp', 'TikTok'].map((filter, index) => (
          <button key={filter} className={`creator-filter-pill ${index === 0 ? 'creator-filter-pill-active' : ''}`}>
            {filter}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {conversations.map((conversation) => {
          const active = conversation.channel === selected;
          return (
            <button
              key={conversation.channel}
              onClick={() => onSelect(conversation.channel)}
              className={`creator-conversation-row ${active ? 'creator-conversation-row-active' : ''}`}
            >
              <ChannelAvatar channel={conversation.channel} />
              <span className="min-w-0 flex-1 text-left">
                <span className="flex items-center justify-between gap-2">
                  <strong className="text-[14px] text-[#111553]">{conversation.channel}</strong>
                  <span className="whitespace-nowrap text-[11px] text-[#4e5093]">{conversation.time}</span>
                </span>
                <span className="mt-1 block truncate text-[12px] text-[#41447b]">{conversation.preview}</span>
              </span>
              <span className="creator-unread-count">{conversation.count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ChatPanel({ channel }: { channel: string }) {
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState<string[]>([]);

  const send = () => {
    const value = draft.trim();
    if (!value) return;
    setSent((items) => [...items, value]);
    setDraft('');
  };

  return (
    <div className="creator-chat-panel">
      <div className="creator-chat-header">
        <div className="flex items-center gap-3">
          <ChannelAvatar channel={channel} />
          <div>
            <p className="text-[15px] font-bold text-[#111553]">{channel}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#4c4f8c]"><span className="h-2 w-2 rounded-full bg-[#19ad58]" />Online</p>
          </div>
        </div>
        <button className="creator-more-button" aria-label="Conversation options">•••</button>
      </div>
      <div className="creator-chat-body">
        <div className="creator-bubble creator-bubble-right">
          Hello! <span>👋</span>
          <small>12:25 PM <CheckCheck size={13} /></small>
        </div>
        <div className="creator-bubble creator-bubble-left">
          <ChannelAvatar channel={channel} />
          <div>
            <p>Hi! Thank you for your support <span>💜</span></p>
            <small>12:26 PM</small>
          </div>
        </div>
        <div className="creator-chat-image-wrap">
          <img src={productImages[0]} alt="Product preview from conversation" />
          <span>12:28 PM</span>
        </div>
        <div className="creator-bubble creator-bubble-right">
          Looks amazing! <span>😍</span>
          <small>12:30 PM <CheckCheck size={13} /></small>
        </div>
        {sent.map((message, index) => (
          <div key={`${message}-${index}`} className="creator-bubble creator-bubble-right creator-sent-bubble">
            {message}
            <small>now <CheckCheck size={13} /></small>
          </div>
        ))}
      </div>
      <div className="creator-compose-row">
        <button aria-label="Attach file"><Paperclip size={19} /></button>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter') send(); }}
          placeholder="Type a message..."
        />
        <button aria-label="Add emoji"><Smile size={19} /></button>
        <button onClick={send} className="creator-send-button" aria-label="Send message"><Send size={18} /></button>
      </div>
    </div>
  );
}

function SalesTrend() {
  const bars = [26, 35, 48, 38, 61, 43, 51, 69, 42, 55, 72];
  return (
    <section className="creator-panel creator-sales-trend">
      <div className="creator-section-title-row">
        <div className="flex items-center gap-3"><BarChart3 size={21} className="text-[#5b20df]" /><h2>Sales Trend</h2></div>
        <button className="creator-small-select">7 Days <ChevronDown size={15} /></button>
      </div>
      <div className="creator-mini-chart">
        {bars.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
      </div>
      <p className="mt-2 text-right text-sm font-semibold text-[#3d8c51]">↑ +32%</p>
    </section>
  );
}

function TopProducts() {
  return (
    <section className="creator-panel creator-top-products">
      <div className="creator-section-title-row">
        <div className="flex items-center gap-3"><ShoppingBagIcon /><h2>Top Products</h2></div>
        <button className="creator-view-all">View All <ChevronRight size={17} /></button>
      </div>
      <div className="grid grid-cols-4 gap-2.5">
        {productImages.map((image, index) => (
          <div key={image} className="creator-small-product">
            <img src={image} alt="Top product" />
          </div>
        ))}
      </div>
    </section>
  );
}

function ShoppingBagIcon() {
  return <span className="creator-simple-bag"><ShoppingBagShape /></span>;
}

function ShoppingBagShape() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8Z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8 9V6a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" /></svg>;
}

export default function Messages() {
  const [selected, setSelected] = useState('Instagram');
  return (
    <div className="space-y-3.5">
      <div className="creator-messages-grid">
        <ConversationList selected={selected} onSelect={setSelected} />
        <ChatPanel channel={selected} />
      </div>
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[.8fr_1.2fr]">
        <SalesTrend />
        <TopProducts />
      </div>
    </div>
  );
}
