const API_URL = 'http://localhost:5000/api';

export const sendChatMessage = async (message, conversationId = null) => {
  const response = await fetch(`${API_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, conversationId }),
  });

  if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
  
  return response.json();
};
