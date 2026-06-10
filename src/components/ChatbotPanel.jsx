import { useEffect, useState } from "react";

const DEFAULT_SUGGESTIONS = [
  "Select a ticket first",
  "What can you help with?",
  "Show ticket summary",
];

const SLA_SUGGESTIONS = {
  Breached: [
    "Why was SLA breached?",
    "Suggest urgent response",
    "Who should be notified?",
  ],
  Warning: [
    "Check SLA risk",
    "Suggest quick response",
    "How can we avoid breach?",
  ],
  "On Time": [
    "Summarize this ticket",
    "Check SLA risk",
    "Suggest a response",
  ],
};

const CONVERSATION_SUGGESTIONS = {
  sla: [
    "What should we do next?",
    "Who is assigned?",
    "Draft a customer update",
  ],
  response: [
    "Make it shorter",
    "Add an apology",
    "Who should send this?",
  ],
  assignment: [
    "Should this be reassigned?",
    "Show ticket priority",
    "Draft an agent note",
  ],
  customer: [
    "Is this customer VIP?",
    "Show ticket summary",
    "Suggest a response",
  ],
  priority: [
    "Should this be escalated?",
    "Check SLA risk",
    "Who is assigned?",
  ],
  status: [
    "What should happen next?",
    "Check SLA risk",
    "Draft a customer update",
  ],
  summary: [
    "Check SLA risk",
    "Who is assigned?",
    "Suggest a response",
  ],
  nextSteps: [
    "Draft a customer update",
    "Who should be notified?",
    "Show ticket summary",
  ],
  general: [
    "Summarize this ticket",
    "Who is assigned?",
    "Suggest a response",
  ],
};

function getSuggestedQuestions(ticket) {
  if (!ticket) {
    return DEFAULT_SUGGESTIONS;
  }

  return SLA_SUGGESTIONS[ticket.slaStatus] ?? SLA_SUGGESTIONS["On Time"];
}

function includesAny(message, keywords) {
  return keywords.some((keyword) => message.includes(keyword));
}

function getMessageTopic(message) {
  const lowerMessage = message.toLowerCase();

  if (includesAny(lowerMessage, ["sla", "breach", "risk"])) {
    return "sla";
  }

  if (
    includesAny(lowerMessage, [
      "response",
      "reply",
      "urgent",
      "quick",
      "shorter",
      "apology",
      "customer update",
      "agent note",
      "send this",
    ])
  ) {
    return "response";
  }

  if (
    includesAny(lowerMessage, [
      "queue",
      "assigned",
      "agent",
      "owner",
      "notified",
      "reassigned",
    ])
  ) {
    return "assignment";
  }

  if (
    includesAny(lowerMessage, ["vip", "customer", "requester", "email"])
  ) {
    return "customer";
  }

  if (includesAny(lowerMessage, ["priority", "escalated", "escalate"])) {
    return "priority";
  }

  if (
    includesAny(lowerMessage, [
      "status",
      "open",
      "pending",
      "resolved",
    ])
  ) {
    return "status";
  }

  if (includesAny(lowerMessage, ["summary", "summarize", "explain"])) {
    return "summary";
  }

  if (includesAny(lowerMessage, ["next", "what should", "action"])) {
    return "nextSteps";
  }

  return "general";
}

export default function ChatbotPanel({ selectedTicket, isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi, how can I help you?",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [suggestedQuestions, setSuggestedQuestions] = useState(
    DEFAULT_SUGGESTIONS
  );

  useEffect(() => {
    // Suggestions intentionally mirror the currently selected ticket.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSuggestedQuestions(getSuggestedQuestions(selectedTicket));
  }, [selectedTicket]);

  function getBotResponse(message, topic) {
    if (!selectedTicket) {
      return "Please select a ticket first using the Ask AI button.";
    }

    if (topic === "sla") {
      if (selectedTicket.slaStatus === "Breached") {
        return `${selectedTicket.id} has already breached SLA. It should be escalated and handled before lower-risk tickets.`;
      }

      if (selectedTicket.slaStatus === "Warning") {
        return `${selectedTicket.id} is approaching SLA risk. Recommended action: respond soon or move it higher in the queue.`;
      }

      return `${selectedTicket.id} is on time. No SLA escalation is needed right now.`;
    }

    if (topic === "response") {
      return `Suggested reply: Hi, thanks for contacting support. We have received your request about "${selectedTicket.subject}". Our team is reviewing it and will update you shortly.`;
    }

    if (topic === "assignment") {
      return `${selectedTicket.id} is in ${selectedTicket.queue} and assigned to ${selectedTicket.assignedAgent}. The assigned agent and queue owner should be notified.`;
    }

    if (topic === "customer") {
      return `${selectedTicket.customer} raised this ticket. Requester email: ${
        selectedTicket.requesterEmail
      }. VIP status: ${selectedTicket.isVip ? "Yes" : "No"}.`;
    }

    if (topic === "priority") {
      return `${selectedTicket.id} has ${selectedTicket.priority} priority and status ${selectedTicket.status}.`;
    }

    if (topic === "status") {
      return `${selectedTicket.id} is currently marked as ${selectedTicket.status}.`;
    }

    if (topic === "summary") {
      return `${selectedTicket.id} summary: ${selectedTicket.subject}. Customer: ${selectedTicket.customer}. Priority: ${selectedTicket.priority}. Status: ${selectedTicket.status}. Assigned agent: ${selectedTicket.assignedAgent}. SLA: ${selectedTicket.slaStatus}.`;
    }

    if (topic === "nextSteps") {
      if (selectedTicket.slaStatus === "Breached") {
        return `Escalate ${selectedTicket.id}, notify ${selectedTicket.assignedAgent}, and send the customer an immediate progress update.`;
      }

      if (selectedTicket.slaStatus === "Warning") {
        return `Prioritize ${selectedTicket.id}, ask ${selectedTicket.assignedAgent} to respond soon, and monitor the SLA deadline.`;
      }

      return `Continue with the normal ${selectedTicket.queue} workflow and keep the customer updated.`;
    }

    return `I found ${selectedTicket.id}, but I do not have a rule for that question yet. Try asking about assigned agent, priority, status, SLA, customer, queue, requester email, summary, or suggested response.`;
  }

  function sendMessage(message) {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      return;
    }

    const topic = getMessageTopic(trimmedMessage);

    setMessages((currentMessages) => [
      ...currentMessages,
      { sender: "user", text: trimmedMessage },
      { sender: "bot", text: getBotResponse(trimmedMessage, topic) },
    ]);

    if (selectedTicket) {
      setSuggestedQuestions(CONVERSATION_SUGGESTIONS[topic]);
    }
  }

  function handleSuggestedQuestion(question) {
    sendMessage(question);
  }

  function handleSendMessage() {
    sendMessage(inputText);
    setInputText("");
  }

  return (
    <aside className={`chatbot-panel ${!isOpen ? "chatbot-collapsed" : ""}`}>
      <div className="chatbot-header">
        <button
          type="button"
          className="chatbot-toggle"
          onClick={onToggle}
          aria-label={isOpen ? "Collapse chatbot" : "Expand chatbot"}
        >
          {isOpen ? ">" : "<"}
        </button>

        {isOpen && <h2>AI Chatbot</h2>}
      </div>

      {isOpen && (
        <>
          <div className="chatbot-current-ticket">
            <span>Current ticket:</span>
            <strong>
              {selectedTicket ? selectedTicket.id : "None selected"}
            </strong>

            {selectedTicket && (
              <p className="chatbot-ticket-subject">{selectedTicket.subject}</p>
            )}
          </div>

          <div className="chatbot-body">
            {selectedTicket && (
              <div className="bot-row">
                <div className="bot-avatar" aria-hidden="true">
                  {"\u{1F916}"}
                </div>
                <div className="chat-bubble bot-bubble">
                  Current ticket selected: {selectedTicket.id}. Priority is{" "}
                  {selectedTicket.priority}, status is {selectedTicket.status},
                  and SLA is {selectedTicket.slaStatus}.
                </div>
              </div>
            )}

            {messages.map((message, index) => {
              if (message.sender === "user") {
                return (
                  <div className="user-row" key={index}>
                    <div className="chat-bubble user-bubble">
                      {message.text}
                    </div>
                  </div>
                );
              }

              return (
                <div className="bot-row" key={index}>
                  <div className="bot-avatar" aria-hidden="true">
                    {"\u{1F916}"}
                  </div>
                  <div className="chat-bubble bot-bubble">{message.text}</div>
                </div>
              );
            })}
          </div>

          <div className="chatbot-actions">
            {suggestedQuestions.map((question) => (
              <button
                type="button"
                key={question}
                onClick={() => handleSuggestedQuestion(question)}
              >
                {question} {"\u2197"}
              </button>
            ))}
          </div>

          <div className="chatbot-input">
            <input
              placeholder="Ask AI Chatbot anything..."
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleSendMessage();
                }
              }}
            />

            <button
              type="button"
              onClick={handleSendMessage}
              aria-label="Send message"
            >
              {"\u2197"}
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
