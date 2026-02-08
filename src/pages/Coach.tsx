import { useState, useRef, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Sparkles, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStorage } from "@/context/StorageContext";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  "Why am I feeling tired lately?",
  "How can I improve my sleep?",
  "Tips for reducing screen time?",
  "How to manage work stress?",
];

// More talkative, friendly, and structured responses
const knowledgeBase = {
  greetings: [
    "Hello there! It's so good to see you. I'm your AI Lifestyle Coach, and I'm ready to help you feel your best. How have you been feeling lately?",
    "Hi! I'm here to support your wellness journey. Whether you want to talk about sleep, stress, or just need a friendly ear, I'm listening. What's on your mind?",
    "Welcome back! I'm excited to help you achieve your goals today. What would you like to focus on?",
  ],
  default: "That's an interesting point! I'm here to listen and help you unpack that. Could you tell me a little more about how that's been affecting your daily routine? I want to make sure I give you the best advice possible.",
  tired: {
    keywords: ["tired", "fatigue", "exhausted", "low energy", "sleepy", "drained"],
    response: (name: string, sleepStatus: string) => `It sounds like you're feeling a bit drained, ${name}. I completely understand how tough that can be. \n\nBased on what you've shared recently, it looks like your sleep pattern has been ${sleepStatus}. \n\nHere are a few gentle suggestions that might help:\n• **Try the 10-3-2-1 rule**: No caffeine 10 hours before bed, no food 3 hours before, no work 2 hours before, and no screens 1 hour before.\n• **Short Nap**: A 20-minute power nap can work wonders without disrupting your night sleep.\n• **Hydration**: Sometimes fatigue is just hidden dehydration. Have you had a glass of water recently?\n\nHow does that sound to you?`
  },
  sleep: {
    keywords: ["sleep", "insomnia", "awake", "night", "bedtime"],
    response: (name: string, sleepStatus: string) => `Sleep is such a foundation for our well-being, isn't it? If you're struggling with it, you're definitely not alone. \n\nI noticed your recent sleep has been ${sleepStatus}. \n\nTo improve this, we could try focusing on your **sleep hygiene**:\n1. **Cool & Dark**: Keep your bedroom around 65°F (18°C).\n2. **Consistent Schedule**: Try going to bed at the same time every night, even on weekends.\n3. **Wind Down**: Read a physical book instead of scrolling on your phone.\n\nWould you like to try setting a specific bedtime goal for tonight?`
  },
  screen: {
    keywords: ["screen", "phone", "mobile", "scrolling", "digital", "instagram", "tiktok"],
    response: (name: string) => `I hear you, ${name}. It's so easy to get sucked into the digital world, isn't it? We all do it! \n\nReducing screen time can significantly lower stress and improve sleep quality. \n\n**Here is a friendly challenge for you:**\n• Try a "phone-free" hour before bed tonight.\n• Use app timers to gently remind yourself to take a break.\n• Keep your phone in another room when you're working or eating.\n\nWhich one of these feels doable for you right now?`
  },
  stress: {
    keywords: ["stress", "anxiety", "worried", "nervous", "overwhelmed", "work", "pressure"],
    response: (name: string) => `I'm really sorry to hear you're feeling stressed, ${name}. It's important to acknowledge those feelings rather than pushing them away. \n\nWhen we're overwhelmed, our cortisol levels spike, which can affect everything from sleep to digestion. \n\n**Let's try a quick grounding exercise together:**\n• Take a deep breath in for 4 seconds...\n• Hold it for 7 seconds...\n• Exhale slowly for 8 seconds.\n\nDo you feel a tiny bit lighter after trying that? I'm here to chat as long as you need.`
  },
  food: {
    keywords: ["food", "diet", "eat", "hungry", "meal", "breakfast", "lunch", "dinner"],
    response: (name: string) => `Nutrition is fuel, ${name}! Eating well is one of the best forms of self-care. \n\nRemember, it's not about being perfect, but about balance. Including more whole foods, leafy greens, and protein can give you steady energy throughout the day.\n\nAre there any specific healthy meals you enjoy cooking, or would you like some quick and easy ideas?`
  },
  motivation: {
    keywords: ["motivat", "lazy", "procrastinat", "hard", "stuck"],
    response: (name: string) => `It's completely normal to feel stuck sometimes, ${name}. Motivation isn't a constant state; it comes and goes like waves. \n\nThe trick is to **just start small**. You don't need to climb the mountain today—just put on your hiking boots. \n\nWhat is one tiny, 5-minute task you could do right now that would make you feel proud? Let's do it together!`
  }
};

export default function Coach() {
  const { dailyEntries, user } = useStorage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: knowledgeBase.greetings[Math.floor(Math.random() * knowledgeBase.greetings.length)],
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [streamingContent, setStreamingContent] = useState(""); // For the typing effect
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent, isTyping]);

  const generateResponse = (message: string) => {
    const lowerMessage = message.toLowerCase();
    const name = user?.name ? user.name.split(" ")[0] : "friend";

    // Analyze recent data for context
    const lastEntry = dailyEntries[dailyEntries.length - 1];
    let sleepStatus = "a bit inconsistent";
    if (lastEntry) {
      if (lastEntry.sleepDuration === "high") sleepStatus = "great (plenty of rest!)";
      else if (lastEntry.sleepDuration === "low") sleepStatus = "a bit low";
      else if (lastEntry.lateSleep) sleepStatus = "a bit delayed";
    }

    // Keyword matching
    if (knowledgeBase.tired.keywords.some(k => lowerMessage.includes(k))) return knowledgeBase.tired.response(name, sleepStatus);
    if (knowledgeBase.sleep.keywords.some(k => lowerMessage.includes(k))) return knowledgeBase.sleep.response(name, sleepStatus);
    if (knowledgeBase.screen.keywords.some(k => lowerMessage.includes(k))) return knowledgeBase.screen.response(name);
    if (knowledgeBase.stress.keywords.some(k => lowerMessage.includes(k))) return knowledgeBase.stress.response(name);
    if (knowledgeBase.food.keywords.some(k => lowerMessage.includes(k))) return knowledgeBase.food.response(name);
    if (knowledgeBase.motivation.keywords.some(k => lowerMessage.includes(k))) return knowledgeBase.motivation.response(name);

    return knowledgeBase.default;
  };

  const simulateStreamingRef = useRef<NodeJS.Timeout | null>(null);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // 1. Simulate "Thinking" delay (1-2 seconds)
    setTimeout(() => {
      const fullResponse = generateResponse(userMessage.content);
      let currentText = "";
      const words = fullResponse.split(" ");
      let wordIndex = 0;

      // 2. Simulate "Streaming" (typing word by word)
      simulateStreamingRef.current = setInterval(() => {
        if (wordIndex < words.length) {
          currentText += (wordIndex === 0 ? "" : " ") + words[wordIndex];
          setStreamingContent(currentText);
          wordIndex++;
        } else {
          // Finished streaming
          if (simulateStreamingRef.current) clearInterval(simulateStreamingRef.current);

          const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: fullResponse,
            timestamp: new Date(),
          };

          setMessages((prev) => [...prev, aiMessage]);
          setStreamingContent("");
          setIsTyping(false);
        }
      }, 50); // Speed of typing (ms per word)

    }, 1500); // Thinking time
  };

  const handleSuggestionClick = (question: string) => {
    setInput(question);
  };

  // Convert markdown-style **bold** to <strong> tags for display
  const formatText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <AppLayout>
      <div className="h-[calc(100vh-8rem)] lg:h-[calc(100vh-4rem)] flex flex-col animate-fade-in">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            AI Lifestyle Coach
          </h1>
          <p className="text-muted-foreground">Your personal wellness assistant</p>
        </div>

        {/* Chat Container */}
        <Card variant="glass" className="flex-1 flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-wellness-teal to-wellness-mint flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-5 py-4 shadow-sm",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-white/80 dark:bg-muted text-foreground"
                  )}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {formatText(message.content)}
                  </p>
                </div>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-wellness-lavender to-wellness-peach flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}

            {/* Streaming Message (Real-time typing effect) */}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-wellness-teal to-wellness-mint flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="max-w-[85%] rounded-2xl px-5 py-4 shadow-sm bg-white/80 dark:bg-muted text-foreground">
                  {streamingContent ? (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {formatText(streamingContent)}
                      <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-primary animate-pulse" />
                    </p>
                  ) : (
                    <div className="flex gap-1 h-5 items-center">
                      <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                      <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                    </div>
                  )}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && !isTyping && (
            <div className="px-4 pb-2">
              <p className="text-xs text-muted-foreground mb-2">Suggested questions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => handleSuggestionClick(question)}
                    className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-muted/80 text-foreground transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <div className="px-4 py-2 bg-status-warning/5 border-t border-status-warning/20">
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <AlertCircle className="w-4 h-4 text-status-warning flex-shrink-0 mt-0.5" />
              <p>
                This AI provides lifestyle guidance only. It does not diagnose, treat, or replace professional medical consultation.
              </p>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border/50">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message your coach..."
                className="flex-1 input-wellness h-12"
              />
              <Button type="submit" variant="wellness" size="icon" className="h-12 w-12" disabled={!input.trim() || isTyping}>
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
