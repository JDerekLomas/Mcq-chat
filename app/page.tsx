"use client";

import { useState } from "react";
import Chat from "@/components/Chat";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800 dark:text-white">
          MCQ Chatbot
        </h1>
        <p className="text-center mb-8 text-gray-600 dark:text-gray-400">
          Powered by Claude AI - Ask questions and get interactive multiple choice responses
        </p>
        <Chat />
      </div>
    </main>
  );
}
