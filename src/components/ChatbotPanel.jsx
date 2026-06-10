import { useEffect, useState } from "react";

export default function ChatbotPanel({ selectedTicket, isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi, how can I help you?",
    },
  ]);

  const [inputText, setInputText] = useState("");

  const [suggestedQuestions, setSuggestedQuestions] = useState([
    "Select a ticket first",
    "What can you help with?",
    "Show ticket summary",
  ]);

  useEffect(() => {
    if (!selectedTicket) {
      setSuggestedQuestions([
        "Select a ticket first",
        "What can you help with?",
        "Show ticket summary",
      ]);
      return;
    }

    if (selectedTicket.slaStatus === "Breached") {
      setSuggestedQuestions([
        "Why was SLA breached?",
        "Suggest urgent response",
        "Who should be notified?",
      ]);
    } else if (selectedTicket.slaStatus === "Warning") {
      setSuggestedQuestions([
        "Check SLA risk",
        "Suggest quick response",
        "How can we avoid breach?",
      ]);
    } else {
      setSuggestedQuestions([
        "Summarize this ticket",
        "Check SLA risk",
        "Suggest a response",
      ]);
    }
  }, [selectedTicket]);

  function addBotMessage(text) {
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        sender: "bot",
        text,
      },
    ]);
  }

  function addUserMessage(text) {
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        sender: "user",
        text,
      },
    ]);
  }

  function updateSuggestedQuestions(topic) {
    if (!selectedTicket) {
      setSuggestedQuestions([
        "Select a ticket first",
        "What can you help with?",
        "Show ticket summary",
      ]);
      return;
    }

    if (topic === "sla") {
      if (selectedTicket.slaStatus === "Breached") {
        setSuggestedQuestions([
          "Why was SLA breached?",
          "Suggest urgent response",
          "Who should be notified?",
        ]);
      } else if (selectedTicket.slaStatus === "Warning") {
        setSuggestedQuestions([
          "How much time is left?",
          "How can we avoid breach?",
          "Suggest quick response",
        ]);
      } else {
        setSuggestedQuestions([
          "What is the SLA target?",
          "Summarize this ticket",
          "Suggest a response",
        ]);
      }
    } else if (topic === "assignment") {
      setSuggestedQuestions([
        "Which queue is it in?",
        "Can this be reassigned?",
        "Show agent workload",
      ]);
    } else if (topic === "priority") {
      setSuggestedQuestions([
        "Why this priority?",
        "What is the SLA target?",
        "Should this be escalated?",
      ]);
    } else if (topic === "customer") {
      setSuggestedQuestions([
        "Is this customer VIP?",
        "What is the requester email?",
        "Summarize customer issue",
      ]);
    } else if (topic === "response") {
      setSuggestedQuestions([
        "Make it more polite",
        "Make it shorter",
        "Add SLA apology",
      ]);
    } else {
      setSuggestedQuestions([
        "Summarize this ticket",
        "Check SLA risk",
        "Suggest a response",
      ]);
    }
  }

  function handleSuggestedQuestion(question) {
    addUserMessage(question);

    if (!selectedTicket) {
      addBotMessage("Please select a ticket first using the Ask AI button.");
      updateSuggestedQuestions("general");
      return;
    }

    const lowerQuestion = question.toLowerCase();

    if (
      lowerQuestion.includes("sla") ||
      lowerQuestion.includes("breach") ||
      lowerQuestion.includes("risk") ||
      lowerQuestion.includes("time left") ||
      lowerQuestion.includes("avoid breach")
    ) {
      if (selectedTicket.slaStatus === "Breached") {
        addBotMessage(
          `${selectedTicket.id} has already breached SLA. It should be escalated and handled before lower-risk tickets.`
        );
      } else if (selectedTicket.slaStatus === "Warning") {
        addBotMessage(
          `${selectedTicket.id} is approaching SLA risk. Recommended action: respond soon or move it higher in the queue.`
        );
      } else {
        addBotMessage(
          `${selectedTicket.id} is on time. No SLA escalation is needed right now.`
        );
      }

      updateSuggestedQuestions("sla");
    } else if (
      lowerQuestion.includes("response") ||
      lowerQuestion.includes("reply") ||
      lowerQuestion.includes("polite") ||
      lowerQuestion.includes("shorter") ||
      lowerQuestion.includes("apology")
    ) {
      addBotMessage(
        `Suggested reply: Hi, thanks for contacting support. We have received your request about "${selectedTicket.subject}". Our team is reviewing it and will update you shortly.`
      );

      updateSuggestedQuestions("response");
    } else if (
      lowerQuestion.includes("queue") ||
      lowerQuestion.includes("reassigned") ||
      lowerQuestion.includes("workload") ||
      lowerQuestion.includes("notified")
    ) {
      addBotMessage(
        `${selectedTicket.id} is in ${selectedTicket.queue} and assigned to ${selectedTicket.assignedAgent}.`
      );

      updateSuggestedQuestions("assignment");
    } else if (
      lowerQuestion.includes("vip") ||
      lowerQuestion.includes("customer") ||
      lowerQuestion.includes("requester")
    ) {
      addBotMessage(
        `${selectedTicket.customer} raised this ticket. Requester email: ${
          selectedTicket.requesterEmail
        }. VIP status: ${selectedTicket.isVip ? "Yes" : "No"}.`
      );

      updateSuggestedQuestions("customer");
    } else if (
      lowerQuestion.includes("priority") ||
      lowerQuestion.includes("escalated")
    ) {
      addBotMessage(
        `${selectedTicket.id} has ${selectedTicket.priority} priority and status ${selectedTicket.status}.`
      );

      updateSuggestedQuestions("priority");
    } else {
      addBotMessage(
        `${selectedTicket.id} summary: ${selectedTicket.subject}. Priority: ${selectedTicket.priority}. Status: ${selectedTicket.status}. SLA: ${selectedTicket.slaStatus}.`
      );

      updateSuggestedQuestions("general");
    }
  }

  function handleSendMessage() {
    const trimmedMessage = inputText.trim();

    if (!trimmedMessage) {
      return;
    }

    addUserMessage(trimmedMessage);

    if (!selectedTicket) {
      addBotMessage("Please select a ticket first using the Ask AI button.");
      updateSuggestedQuestions("general");
      setInputText("");
      return;
    }

    const lowerMessage = trimmedMessage.toLowerCase();

    if (
      lowerMessage.includes("assigned") ||
      lowerMessage.includes("agent") ||
      lowerMessage.includes("owner")
    ) {
      addBotMessage(
        `${selectedTicket.id} is assigned to ${selectedTicket.assignedAgent}.`
      );
      updateSuggestedQuestions("assignment");
    } else if (
      lowerMessage.includes("priority") ||
      lowerMessage.includes("urgent")
    ) {
      addBotMessage(
        `${selectedTicket.id} has ${selectedTicket.priority} priority.`
      );
      updateSuggestedQuestions("priority");
    } else if (
      lowerMessage.includes("status") ||
      lowerMessage.includes("open") ||
      lowerMessage.includes("pending") ||
      lowerMessage.includes("resolved") ||
      lowerMessage.includes("escalated")
    ) {
      addBotMessage(
        `${selectedTicket.id} is currently marked as ${selectedTicket.status}.`
      );
      updateSuggestedQuestions("general");
    } else if (
      lowerMessage.includes("sla") ||
      lowerMessage.includes("breach") ||
      lowerMessage.includes("risk")
    ) {
      addBotMessage(
        `${selectedTicket.id} has SLA status: ${selectedTicket.slaStatus}.`
      );
      updateSuggestedQuestions("sla");
    } else if (
      lowerMessage.includes("customer") ||
      lowerMessage.includes("company") ||
      lowerMessage.includes("client")
    ) {
      addBotMessage(
        `${selectedTicket.id} was raised by ${selectedTicket.customer}.`
      );
      updateSuggestedQuestions("customer");
    } else if (lowerMessage.includes("queue")) {
      addBotMessage(
        `${selectedTicket.id} is currently in the ${selectedTicket.queue}.`
      );
      updateSuggestedQuestions("assignment");
    } else if (
      lowerMessage.includes("email") ||
      lowerMessage.includes("requester")
    ) {
      addBotMessage(
        `The requester email for ${selectedTicket.id} is ${selectedTicket.requesterEmail}.`
      );
      updateSuggestedQuestions("customer");
    } else if (
      lowerMessage.includes("summary") ||
      lowerMessage.includes("summarize") ||
      lowerMessage.includes("explain")
    ) {
      addBotMessage(
        `${selectedTicket.id} summary: ${selectedTicket.subject}. Customer: ${selectedTicket.customer}. Priority: ${selectedTicket.priority}. Status: ${selectedTicket.status}. Assigned agent: ${selectedTicket.assignedAgent}. SLA: ${selectedTicket.slaStatus}.`
      );
      updateSuggestedQuestions("general");
    } else if (
      lowerMessage.includes("reply") ||
      lowerMessage.includes("response")
    ) {
      addBotMessage(
        `Suggested reply: Hi, thanks for contacting support. We have received your request about "${selectedTicket.subject}". Our team is reviewing it and will update you shortly.`
      );
      updateSuggestedQuestions("response");
    } else {
      addBotMessage(
        `I found ${selectedTicket.id}, but I do not have a rule for that question yet. Try asking about assigned agent, priority, status, SLA, customer, queue, requester email, summary, or suggested response.`
      );
      updateSuggestedQuestions("general");
    }

    setInputText("");
  }

  return (
    <aside className={`chatbot-panel ${!isOpen ? "chatbot-collapsed" : ""}`}>
      <div className="chatbot-header">
        <button className="chatbot-toggle" onClick={onToggle}>
          {isOpen ? ">" : "<"}
        </button>

        {isOpen && <h2>AI Chatbot</h2>}
      </div>

      {isOpen && (
        <>
          <div className="chatbot-current-ticket">
            <span>Current ticket:</span>
            <strong>{selectedTicket ? selectedTicket.id : "None selected"}</strong>

            {selectedTicket && (
              <p className="chatbot-ticket-subject">{selectedTicket.subject}</p>
            )}
          </div>

          <div className="chatbot-body">
            {selectedTicket && (
              <div className="bot-row">
                <div className="bot-avatar">🤖</div>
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
                  <div className="bot-avatar">🤖</div>
                  <div className="chat-bubble bot-bubble">{message.text}</div>
                </div>
              );
            })}
          </div>

          <div className="chatbot-actions">
            {suggestedQuestions.map((question) => (
              <button
                key={question}
                onClick={() => handleSuggestedQuestion(question)}
              >
                {question} ↗
              </button>
            ))}
          </div>

          <div className="chatbot-input">
            <input
              placeholder="Ask AI Chatbot anything..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage();
                }
              }}
            />

            <button onClick={handleSendMessage}>↗</button>
          </div>
        </>
      )}
    </aside>
  );
}