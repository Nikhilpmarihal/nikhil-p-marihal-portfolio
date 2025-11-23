import { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { createBlob, decode, decodeAudioData } from '../utils/audio-utils';
import { getSystemInstruction } from '../constants';

const API_KEY = process.env.API_KEY || '';

export const useLive = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false); // Model is speaking
  const [isUserSpeaking, setIsUserSpeaking] = useState(false); // User is speaking
  const [volume, setVolume] = useState(0); // For visualization
  const [error, setError] = useState<string | null>(null);

  // Refs for audio context and state to avoid closure staleness
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  
  // VAD Refs
  const isUserSpeakingRef = useRef(false);
  const lastSpeechTimeRef = useRef(0);
  
  // ScriptProcessor is deprecated but currently the most reliable way 
  // to get raw PCM data without complex AudioWorklet setup in this environment.
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);

  const disconnect = useCallback(() => {
    // Stop all audio sources
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    sourcesRef.current.clear();

    // Close session
    if (sessionRef.current) {
      // No explicit close method on the session object in some SDK versions, 
      // but we drop the reference. The socket closes when GC'd or context closes.
      sessionRef.current = null;
    }

    // Stop media stream
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }

    // Close contexts
    if (inputAudioContextRef.current) {
      inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }
    if (outputAudioContextRef.current) {
      outputAudioContextRef.current.close();
      outputAudioContextRef.current = null;
    }

    if (scriptProcessorRef.current) {
        scriptProcessorRef.current.disconnect();
        scriptProcessorRef.current = null;
    }

    setIsConnected(false);
    setIsSpeaking(false);
    setIsUserSpeaking(false);
    setVolume(0);
  }, []);

  const connect = useCallback(async () => {
    if (!API_KEY) {
      setError("API Key missing");
      return;
    }

    try {
      setError(null);
      
      // Initialize Audio Contexts
      // Input: 16kHz for Gemini
      const InputContextClass = (window.AudioContext || (window as any).webkitAudioContext);
      const inputCtx = new InputContextClass({ sampleRate: 16000 });
      inputAudioContextRef.current = inputCtx;

      // Output: 24kHz for Gemini
      const OutputContextClass = (window.AudioContext || (window as any).webkitAudioContext);
      const outputCtx = new OutputContextClass({ sampleRate: 24000 });
      outputAudioContextRef.current = outputCtx;
      
      const outputNode = outputCtx.createGain();
      outputNode.connect(outputCtx.destination);

      // Get Microphone
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // Initialize Gemini Client
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      
      // Create Session
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            console.log("Gemini Live Connected");
            setIsConnected(true);

            // Setup Input Stream
            const source = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessorRef.current = processor;

            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              
              // Calculate volume for visualizer & VAD
              let sum = 0;
              for (let i = 0; i < inputData.length; i++) {
                sum += inputData[i] * inputData[i];
              }
              const rms = Math.sqrt(sum / inputData.length);
              
              // Only update volume state periodically or if significant change to reduce renders
              setVolume(v => Math.max(v * 0.9, rms * 5)); // Decay

              // Simple VAD (Voice Activity Detection)
              const SPEECH_THRESHOLD = 0.02;
              const SILENCE_DURATION = 1000; // 1 second

              if (rms > SPEECH_THRESHOLD) {
                lastSpeechTimeRef.current = Date.now();
                if (!isUserSpeakingRef.current) {
                  isUserSpeakingRef.current = true;
                  setIsUserSpeaking(true);
                }
              } else {
                if (isUserSpeakingRef.current && (Date.now() - lastSpeechTimeRef.current > SILENCE_DURATION)) {
                  isUserSpeakingRef.current = false;
                  setIsUserSpeaking(false);
                }
              }

              const pcmBlob = createBlob(inputData);
              
              // Send to Gemini
              sessionPromise.then(session => {
                 session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(processor);
            processor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            
            if (base64Audio) {
              setIsSpeaking(true);
              const ctx = outputAudioContextRef.current;
              if (!ctx) return;

              // Ensure playback scheduling
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);

              const audioBuffer = await decodeAudioData(
                decode(base64Audio),
                ctx,
                24000,
                1
              );

              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputNode);
              
              source.addEventListener('ended', () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) {
                    setIsSpeaking(false);
                }
              });

              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            // Handle Interruption
            if (message.serverContent?.interrupted) {
              console.log("Interrupted");
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setIsSpeaking(false);
            }
          },
          onclose: () => {
            console.log("Gemini Live Closed");
            disconnect();
          },
          onerror: (err) => {
            console.error("Gemini Live Error", err);
            setError("Connection error");
            disconnect();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } }
          },
          systemInstruction: getSystemInstruction() + " You are speaking in a voice conversation. Keep responses slightly more concise and conversational.",
        }
      });
      
      sessionRef.current = sessionPromise;

    } catch (err: any) {
      console.error("Failed to connect", err);
      setError(err.message || "Failed to start audio session");
      disconnect();
    }
  }, [disconnect]);

  return {
    connect,
    disconnect,
    isConnected,
    isSpeaking,
    isUserSpeaking,
    volume,
    error
  };
};