import React, { useEffect, useState } from "react";

interface VoiceInputProps {
  onResult: (transcript: string) => void;
}

const SpeechRecognition =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;
recognition.continuous = false;

const VoiceInput: React.FC<VoiceInputProps> = ({ onResult }) => {
  const [isListening, setIsListening] = useState<boolean>(false);

  const startListening = () => {
    setIsListening(true);
    recognition.start();
  };

  const stopListening = () => {
    setIsListening(false);
    recognition.stop();
  };

  useEffect(() => {
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript); // Send text back to parent
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  }, [onResult]);

  return (
    <button onClick={isListening ? stopListening : startListening}>
      🎤 {isListening ? "Listening..." : "Start Voice"}
    </button>
  );
};

export default VoiceInput;