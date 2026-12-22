import { createContext, useContext, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Chat from "./pages/Chat";
import Domains from "./pages/Domains";
import History from "./pages/History";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import { useState as useReactState } from "react";

export type Message = { id: number; role: "user" | "agent"; text: string; domain: string; time: string; saved?: boolean; photo?: boolean };
type SolvContextType = { messages: Message[]; setMessages: React.Dispatch<React.SetStateAction<Message[]>>; domain: string; setDomain: (value: string) => void; style: string; setStyle: (value: string) => void; voice: boolean; setVoice: (value: boolean) => void };
const SolvContext = createContext<SolvContextType | null>(null);
export const useSolv = () => { const context = useContext(SolvContext); if (!context) throw new Error("SOLV context is missing"); return context; };
const initial: Message[] = [
 { id: 1, role: "user", text: "Is this mole cancerous?", domain: "Medical", time: "10:42 AM", photo: true },
 { id: 2, role: "agent", text: "I can help you think through what to look for, but I can’t diagnose skin cancer from a photo. A clinician or dermatologist is the right person to assess it.\n\nA useful guide is **ABCDE**:\n• **A**symmetry — one half differs from the other\n• **B**order — edges are irregular or blurred\n• **C**olor — multiple or uneven colors\n• **D**iameter — larger than about 6 mm\n• **E**volving — changing in size, shape, or color\n\nIf it’s new, changing, bleeding, or worrying you, book a medical assessment. Seek prompt care for rapid changes. This isn’t a diagnosis.", domain: "Medical", time: "10:42 AM" }
];
const queryClient = new QueryClient();
const App = () => {
 const [messages, setMessages] = useReactState(initial); const [domain, setDomain] = useReactState(""); const [style, setStyle] = useReactState("Detailed"); const [voice, setVoice] = useReactState(false);
 return <QueryClientProvider client={queryClient}><TooltipProvider><Toaster/><Sonner/><SolvContext.Provider value={{messages,setMessages,domain,setDomain,style,setStyle,voice,setVoice}}><BrowserRouter><Routes><Route path="/" element={<Index/>}/><Route path="/chat" element={<Chat/>}/><Route path="/domains" element={<Domains/>}/><Route path="/history" element={<History/>}/><Route path="/settings" element={<Settings/>}/><Route path="*" element={<NotFound/>}/></Routes></BrowserRouter></SolvContext.Provider></TooltipProvider></QueryClientProvider>;
};
export default App;
