import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { ChatAdvisor } from './components/ChatAdvisor';
import { EnquiryForm } from './components/EnquiryForm';
import { Footer } from './components/Footer';
import { ChatMessage, EnquiryForm as EnquiryFormType, ChatApiResponse, RecommendationItem } from './types';

const INITIAL_FORM_STATE: EnquiryFormType = {
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  application: '',
  appliances: '',
  backupHours: '',
  solarAvailable: '',
  budget: '',
  purchaseTimeline: '',
  recommendedProduct: '',
  alternativeProduct: '',
  notes: ''
};

const INITIAL_GREETING = `Hello! Welcome to Sunpower Renewables.

I'm your AI Energy Advisor.

You can speak naturally or type your requirements.

I'll understand your needs, automatically complete your enquiry form, and recommend the most suitable Sunpower Renewables solution.`;

export default function App() {
  const [formData, setFormData] = useState<EnquiryFormType>(INITIAL_FORM_STATE);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'greeting-1',
      sender: 'advisor',
      text: INITIAL_GREETING,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [activeMobileTab, setActiveMobileTab] = useState<'chat' | 'form'>('chat');
  const [isLoading, setIsLoading] = useState(false);
  const [isTtsEnabled, setIsTtsEnabled] = useState(true);

  // Web Speech Synthesis (TTS) Helper
  const speakText = useCallback((text: string) => {
    if (!isTtsEnabled || !('speechSynthesis' in window)) return;

    try {
      window.speechSynthesis.cancel(); // Stop any ongoing speech
      const cleanText = text.replace(/[*_#\-]/g, ' ').trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('Speech synthesis error:', err);
    }
  }, [isTtsEnabled]);

  // Speak initial greeting if TTS is enabled on first interaction or user toggles
  useEffect(() => {
    // Speak greeting once initialized if permitted
  }, []);

  // Calculate form completion percentage
  const calculateCompletionPercent = (): number => {
    const fieldsToTrack: (keyof EnquiryFormType)[] = [
      'name', 'email', 'phone', 'country', 'application',
      'appliances', 'backupHours', 'solarAvailable', 'budget',
      'purchaseTimeline', 'recommendedProduct'
    ];

    let filledCount = 0;
    fieldsToTrack.forEach(field => {
      if (formData[field] && formData[field].trim() !== '') {
        filledCount++;
      }
    });

    return Math.round((filledCount / fieldsToTrack.length) * 100);
  };

  // Update enquiry form fields merge
  const handleUpdateForm = (updatedFields: Partial<EnquiryFormType>) => {
    setFormData(prev => ({ ...prev, ...updatedFields }));
  };

  // Send Message & Process Advisor Response
  const handleSendMessage = async (text: string, isVoice: boolean = false) => {
    if (!text.trim() || isLoading) return;

    const userMsgId = `user-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isVoiceInput: isVoice
    };

    const updatedHistory = [...messages, userMessage];
    setMessages(updatedHistory);
    setIsLoading(true);

    try {
      const response = await fetch('/api/advisor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text.trim(),
          history: updatedHistory.map(m => ({ role: m.sender, content: m.text })),
          currentForm: formData,
          isVoiceInput: isVoice
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data: ChatApiResponse = await response.json();

      // Merge updated form fields from AI response
      if (data.updatedForm && Object.keys(data.updatedForm).length > 0) {
        setFormData(prev => {
          const next = { ...prev };
          (Object.keys(data.updatedForm) as (keyof EnquiryFormType)[]).forEach(k => {
            if (data.updatedForm[k] && data.updatedForm[k]?.trim() !== '') {
              next[k] = data.updatedForm[k]!;
            }
          });
          return next;
        });
      }

      // Append Advisor Response Message
      const advisorMsgId = `advisor-${Date.now()}`;
      const advisorMsg: ChatMessage = {
        id: advisorMsgId,
        sender: 'advisor',
        text: data.replyMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendations: data.recommendations,
        updatedFormSnapshot: data.updatedForm
      };

      setMessages(prev => [...prev, advisorMsg]);

      // Speak response aloud if TTS enabled
      if (data.speechText || data.replyMessage) {
        speakText(data.speechText || data.replyMessage);
      }

    } catch (err: any) {
      console.error('Error sending message to advisor:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'advisor',
        text: 'I apologize, but I experienced a brief connectivity issue. Please state your energy requirements again or specify what you are powering.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Action when user clicks "Get Quote" on a recommendation card
  const handleSelectProductForQuote = (productName: string) => {
    setFormData(prev => ({
      ...prev,
      recommendedProduct: productName
    }));
    setActiveMobileTab('form');
  };

  // Reset Session
  const handleReset = () => {
    if (window.confirm('Start a new enquiry session? This will clear current form details and chat history.')) {
      setFormData(INITIAL_FORM_STATE);
      setMessages([
        {
          id: `greeting-${Date.now()}`,
          sender: 'advisor',
          text: INITIAL_GREETING,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  };

  // Submit Enquiry Handler
  const handleSubmitEnquiry = () => {
    console.log('Enquiry submitted successfully:', formData);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans antialiased text-slate-800">
      
      {/* Top Header */}
      <Header
        activeMobileTab={activeMobileTab}
        setActiveMobileTab={setActiveMobileTab}
        formCompletionPercent={calculateCompletionPercent()}
        onReset={handleReset}
        isTtsEnabled={isTtsEnabled}
        setIsTtsEnabled={setIsTtsEnabled}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 lg:p-6 flex flex-col">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch min-h-[600px]">
          
          {/* Left Column: AI Advisor Chat */}
          <div
            className={`lg:col-span-7 flex flex-col ${
              activeMobileTab === 'chat' ? 'block' : 'hidden lg:flex'
            }`}
          >
            <ChatAdvisor
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              onSelectProductForQuote={handleSelectProductForQuote}
              onSpeakMessage={speakText}
            />
          </div>

          {/* Right Column: Live Enquiry Form */}
          <div
            className={`lg:col-span-5 flex flex-col ${
              activeMobileTab === 'form' ? 'block' : 'hidden lg:flex'
            }`}
          >
            <EnquiryForm
              formData={formData}
              onUpdateForm={handleUpdateForm}
              completionPercent={calculateCompletionPercent()}
              onSubmitEnquiry={handleSubmitEnquiry}
            />
          </div>

        </div>
      </main>

      {/* Bottom Footer */}
      <Footer />
    </div>
  );
}
