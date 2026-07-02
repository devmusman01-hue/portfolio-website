import { useState } from 'react';
import { CheckCircle, Circle, ExternalLink } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useContactMessages } from '../../hooks/usePortfolioData';
import type { ContactMessage } from '../../lib/supabase';

function AdminMessages() {
  const { messages, loading, refetch } = useContactMessages();
  const [expandedMessage, setExpandedMessage] = useState<string | null>(null);

  const handleToggleRead = async (message: ContactMessage) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .update({ read: !message.read })
        .eq('id', message.id);

      if (error) throw error;
      refetch();
    } catch (err) {
      console.error('Update error:', err);
      alert('Failed to update message');
    }
  };

  if (loading) {
    return <div className="text-neutral-600">Loading...</div>;
  }

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-neutral-900">Contact Messages</h1>
        {unreadCount > 0 && (
          <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
            {unreadCount} unread
          </span>
        )}
      </div>

      {messages.length === 0 ? (
        <div className="card p-12 text-center text-neutral-500">
          No messages yet
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`card p-4 cursor-pointer transition-colors ${
                !message.read ? 'border-primary-200 bg-primary-50/30' : ''
              }`}
              onClick={() => setExpandedMessage(expandedMessage === message.id ? null : message.id)}
            >
              <div className="flex items-start gap-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleRead(message);
                  }}
                  className={`mt-1 ${message.read ? 'text-primary-300' : 'text-primary-600'} hover:text-primary-700`}
                >
                  {message.read ? <CheckCircle size={20} /> : <Circle size={20} />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={`font-medium text-neutral-900 ${!message.read ? 'font-semibold' : ''}`}>
                      {message.name}
                    </span>
                    <span className="text-xs text-neutral-400">
                      {new Date(message.created_at).toLocaleDateString()} at{' '}
                      {new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600 mb-2">
                    <a
                      href={`mailto:${message.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-primary-600 flex items-center gap-1"
                    >
                      {message.email}
                    </a>
                    {message.phone && (
                      <span>
                        | {message.phone}
                      </span>
                    )}
                  </div>

                  {message.subject && (
                    <p className="text-sm text-primary-700 font-medium mb-1">
                      {message.subject}
                    </p>
                  )}

                  <p className={`text-sm text-neutral-600 ${expandedMessage === message.id ? '' : 'line-clamp-1'}`}>
                    {message.message}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminMessages;
