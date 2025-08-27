'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { FaMicrophone, FaMicrophoneSlash, FaStop } from 'react-icons/fa';
import { FaSearch } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

interface VoiceSearchProps {
  onTranscript: (transcript: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  disableAutoNavigate?: boolean; // New prop to disable auto-navigation
}

// Global speech recognition manager to prevent multiple instances
class SpeechRecognitionManager {
  private static instance: SpeechRecognitionManager;
  private recognition: any = null;
  private isActive = false;
  private currentCallback: ((transcript: string) => void) | null = null;
  private fallbackRecognition: any = null;

  private constructor() {}

  static getInstance(): SpeechRecognitionManager {
    if (!SpeechRecognitionManager.instance) {
      SpeechRecognitionManager.instance = new SpeechRecognitionManager();
    }
    return SpeechRecognitionManager.instance;
  }

  initialize(callback: (transcript: string) => void): boolean {
    if (this.isActive) {
      return false; // Already active
    }

    try {
      // Try multiple speech recognition APIs
      let SpeechRecognition = null;
      
      // Try standard SpeechRecognition first
      if (typeof window !== 'undefined') {
        SpeechRecognition = (window as any).SpeechRecognition || 
                           (window as any).webkitSpeechRecognition ||
                           (window as any).mozSpeechRecognition ||
                           (window as any).msSpeechRecognition;
      }

      if (!SpeechRecognition) {
        console.error('No speech recognition API found');
        return false;
      }

      this.recognition = new SpeechRecognition();
      this.currentCallback = callback;
      this.setupRecognition();
      
      console.log('✅ Speech recognition initialized successfully');
      return true;
    } catch (error) {
      console.error('Failed to initialize speech recognition:', error);
      return false;
    }
  }

  private setupRecognition() {
    if (!this.recognition) return;

    // Configure recognition settings
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-US';
    this.recognition.maxAlternatives = 1;
    this.recognition.serviceURI = '';

    // Event handlers
    this.recognition.onstart = () => {
      console.log('🎤 Speech recognition started successfully');
      this.isActive = true;
    };

    this.recognition.onresult = (event: any) => {
      console.log('🎯 Speech recognition result:', event);
      
      if (!event.results) {
        console.log('No results in event');
        return;
      }

      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result && result[0]) {
          const transcript = result[0].transcript;
          if (result.isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
      }

      console.log('📝 Final transcript:', finalTranscript);
      console.log('🔄 Interim transcript:', interimTranscript);

      if (this.currentCallback && (finalTranscript || interimTranscript)) {
        // Send the combined transcript to the callback
        const fullTranscript = finalTranscript + interimTranscript;
        console.log('📤 Sending transcript to callback:', fullTranscript);
        this.currentCallback(fullTranscript);
        
        // If we have final results, stop immediately
        if (finalTranscript) {
          console.log('✅ Final transcript received, stopping recognition immediately');
          setTimeout(() => {
            if (this.recognition && this.isActive) {
              this.stop();
            }
          }, 500); // Small delay to ensure transcript is processed
        }
      }
    };

    this.recognition.onerror = (event: any) => {
      console.error('❌ Speech recognition error:', event.error, event);
      
      // Handle specific errors
      switch (event.error) {
        case 'not-allowed':
          console.error('Microphone access denied');
          break;
        case 'no-speech':
          console.error('No speech detected');
          break;
        case 'audio-capture':
          console.error('Audio capture failed');
          break;
        case 'network':
          console.error('Network error');
          break;
        case 'aborted':
          console.log('Speech recognition aborted');
          return; // Don't treat aborted as an error
        default:
          console.error('Unknown error:', event.error);
      }
      
      if (event.error !== 'aborted') {
        this.isActive = false;
      }
    };

    this.recognition.onend = () => {
      console.log('🛑 Speech recognition ended');
      this.isActive = false;
      
      // Don't call callback with empty string as it clears the transcript
      // The transcript should already be set from onresult
      console.log('🔄 Recognition ended, transcript should be preserved');
    };

    this.recognition.onnomatch = () => {
      console.log('🔍 No speech detected');
    };

    this.recognition.onaudiostart = () => {
      console.log('🎵 Audio input started');
    };

    this.recognition.onaudioend = () => {
      console.log('🔇 Audio input ended');
    };

    this.recognition.onsoundstart = () => {
      console.log('🔊 Sound detected');
    };

    this.recognition.onsoundend = () => {
      console.log('🔇 Sound ended');
    };

    this.recognition.onspeechstart = () => {
      console.log('🗣️ Speech started');
    };

    this.recognition.onspeechend = () => {
      console.log('🤐 Speech ended');
    };
  }

  start(): boolean {
    if (!this.recognition || this.isActive) {
      return false;
    }

    try {
      console.log('🚀 Starting speech recognition...');
      this.recognition.start();
      return true;
    } catch (error) {
      console.error('Failed to start speech recognition:', error);
      return false;
    }
  }

  stop(): void {
    if (this.recognition && this.isActive) {
      try {
        console.log('🛑 Stopping speech recognition...');
        this.recognition.stop();
      } catch (error) {
        console.log('Stop error (normal):', error);
      }
    }
  }

  isListening(): boolean {
    return this.isActive;
  }

  cleanup(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
        this.recognition.abort();
      } catch (error) {
        // Ignore cleanup errors
      }
      this.recognition = null;
      this.isActive = false;
      this.currentCallback = null;
    }
  }
}

// Reactive waveform that vibrates based on amplitude (0..1)
const ReactiveWave: React.FC<{ amplitude: number; className?: string }> = ({ amplitude, className = "" }) => {
  const path1Ref = useRef<SVGPathElement | null>(null);
  const path2Ref = useRef<SVGPathElement | null>(null);
  const path3Ref = useRef<SVGPathElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const phaseRef = useRef(0);

  const draw = useCallback((amp: number) => {
    const width = 1200;
    const height = 200;
    const midY = height / 2;
    const points = 120; // smoothness

    const silent = amp < 0.01; // stricter flatness

    if (silent) {
      const flat = `M0 ${midY} L ${width} ${midY}`;
      if (path1Ref.current) path1Ref.current.setAttribute('d', flat);
      if (path2Ref.current) path2Ref.current.setAttribute('d', flat);
      if (path3Ref.current) path3Ref.current.setAttribute('d', flat);
      return;
    }

    // Stronger visual amplitude when speaking
    const baseA = Math.min(1, Math.max(0, amp)) * 85; // up to 85px

    const build = (freq: number, speed: number, damp: number) => {
      const A = baseA * damp;
      const phase = phaseRef.current * speed;
      let d = `M0 ${midY}`;
      for (let i = 0; i <= points; i++) {
        const t = i / points;
        const x = t * width;
        const y = midY + Math.sin(t * Math.PI * 2 * freq + phase) * A * (0.7 + 0.3 * Math.sin(t * Math.PI));
        d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
      }
      return d;
    };

    if (path1Ref.current) path1Ref.current.setAttribute('d', build(1.2, 1.9, 1));
    if (path2Ref.current) path2Ref.current.setAttribute('d', build(1.7, 1.3, 0.7));
    if (path3Ref.current) path3Ref.current.setAttribute('d', build(2.4, 0.85, 0.5));
  }, []);

  useEffect(() => {
    const loop = () => {
      if (amplitude >= 0.01) {
        phaseRef.current += 0.12; // faster when speaking
      }
      draw(amplitude);
      rafRef.current = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [amplitude, draw]);

  return (
    <svg className={`w-full h-full ${className}`} viewBox="0 0 1200 200" preserveAspectRatio="none">
      <defs>
        <linearGradient id="waveGradDynamic" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <g>
        <path ref={path1Ref} stroke="url(#waveGradDynamic)" strokeWidth="3" fill="none" />
        <path ref={path2Ref} stroke="url(#waveGradDynamic)" strokeWidth="2" fill="none" opacity="0.65" />
        <path ref={path3Ref} stroke="url(#waveGradDynamic)" strokeWidth="2" fill="none" opacity="0.4" />
      </g>
    </svg>
  );
};

const VoiceSearch: React.FC<VoiceSearchProps> = ({
  onTranscript,
  placeholder = "Search properties...",
  className = "",
  disabled = false,
  disableAutoNavigate = false
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<'granted' | 'denied' | 'prompt' | 'unknown'>('unknown');
  
  const managerRef = useRef<SpeechRecognitionManager | null>(null);
  const isStartingRef = useRef(false);
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTranscriptRef = useRef('');
  const wasListeningRef = useRef(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const voiceNavigateTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Live input level for waveform animation (0..1)
  const [inputLevel, setInputLevel] = useState(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const router = useRouter();

  // Check microphone permission status
  const checkMicrophonePermission = useCallback(async () => {
    try {
      // Some browsers implement permissions API
      if (navigator.permissions && navigator.permissions.query) {
        const permission = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        setPermissionStatus(permission.state);
        permission.onchange = () => {
          setPermissionStatus(permission.state);
        };
      } else {
        // Fallback when permissions API is not available
        setPermissionStatus('unknown');
      }
    } catch (err) {
      console.error('Error checking microphone permission:', err);
      setPermissionStatus('unknown');
    }
  }, []);

  const navigateToSearch = useCallback((query: string) => {
    // Don't navigate if auto-navigation is disabled OR if this is text input (not voice mode)
    if (disableAutoNavigate || !isVoiceMode) return;
    
    const searchQuery = query.trim();
    if (!searchQuery) return;

    const encoded = encodeURIComponent(searchQuery);
    router.push(`/find-properties?search=${encoded}`);
  }, [router, disableAutoNavigate, isVoiceMode]);

  useEffect(() => {
    // Check if browser supports SpeechRecognition
    if (typeof window !== 'undefined') {
      console.log('🔍 Checking speech recognition support...');
      
      const SpeechRecognition = (window as any).SpeechRecognition || 
                               (window as any).webkitSpeechRecognition ||
                               (window as any).mozSpeechRecognition ||
                               (window as any).msSpeechRecognition;
      
      if (SpeechRecognition) {
        console.log('✅ Speech recognition API found:', SpeechRecognition.name);
        setIsSupported(true);
        managerRef.current = SpeechRecognitionManager.getInstance();
        checkMicrophonePermission();
      } else {
        console.error('❌ Speech recognition not supported in this browser');
        setIsSupported(false);
        setError('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
      }
      
      // Log browser information
      console.log('🌐 Browser Info:', {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        mediaDevices: !!navigator.mediaDevices,
        permissions: !!navigator.permissions
      });
    }

    // Cleanup function
    return () => {
      if (managerRef.current) {
        managerRef.current.cleanup();
      }
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
      // Cleanup audio monitor on unmount
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (mediaStreamRef.current) mediaStreamRef.current.getTracks().forEach(t => t.stop());
      if (audioContextRef.current) try { audioContextRef.current.close(); } catch {}
    };
  }, [checkMicrophonePermission]);

  // Auto-search function that triggers after 1 second of silence (kept as fallback)
  const triggerAutoSearch = useCallback((transcriptText: string) => {
    // Clear any existing timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Set new timeout for 1 second
    searchTimeoutRef.current = setTimeout(() => {
      if (transcriptText.trim() && transcriptText !== lastTranscriptRef.current) {
        console.log('🔍 Auto-searching after 1 second of silence:', transcriptText);
        lastTranscriptRef.current = transcriptText;
        onTranscript(transcriptText);
        // Do not navigate here to avoid duplicate navigations; navigation happens when listening stops
      }
    }, 1000);
  }, [onTranscript]);

  const startListening = useCallback(() => {
    if (!isSupported || disabled || isStartingRef.current || !managerRef.current) return;
    
    try {
      // Stop any existing recognition first
      if (managerRef.current.isListening()) {
        managerRef.current.stop();
      }
      
      // Clear previous state
      setTranscript('');
      setError(null);
      isStartingRef.current = true;
      setIsVoiceMode(true);
      console.log('🎤 Setting isVoiceMode to true');
      if (voiceNavigateTimeoutRef.current) {
        clearTimeout(voiceNavigateTimeoutRef.current);
        voiceNavigateTimeoutRef.current = null;
      }
      
      // Initialize and start
      if (managerRef.current.initialize((newTranscript: string) => {
        console.log('🎤 Received transcript:', newTranscript);
        console.log('🎤 Current transcript state:', transcript);
        console.log('🎤 Is voice mode:', isVoiceMode);
        console.log('🎤 Transcript length:', newTranscript.length);
        console.log('🎤 Transcript trimmed:', newTranscript.trim());
        
        // Always update the transcript when we receive new data
        if (newTranscript.trim()) {
          console.log('📝 Setting transcript:', newTranscript);
          setTranscript(newTranscript);
          onTranscript(newTranscript);
          
          // Auto-navigate immediately when transcript is received in voice mode
          if (isVoiceMode) {
            console.log('🚀 Auto-navigating immediately with transcript:', newTranscript);
            console.log('🚀 Router object:', router);
            
            // Smart routing based on keywords
            const query = newTranscript.trim().toLowerCase();
            let targetUrl = '';
            
            // Professional categories
            const professionalKeywords = [
              'engineer', 'electrician', 'plumber', 'painter', 'carpenter', 
              'mason', 'welder', 'loader', 'driver', 'agent', 'amin', 'others'
            ];
            
            // Property keywords
            const propertyKeywords = [
              'house', 'apartment', 'land', 'property', 'real estate', 'buy', 'sell',
              'rent', 'lease', 'home', 'building', 'construction', 'development'
            ];
            
            // Check if it's a professional search
            const isProfessional = professionalKeywords.some(keyword => 
              query.includes(keyword)
            );
            
            // Check if it's a property search
            const isProperty = propertyKeywords.some(keyword => 
              query.includes(keyword)
            );
            
            if (isProfessional) {
              // Route to professionals page with the specific profession
              const profession = professionalKeywords.find(keyword => 
                query.includes(keyword)
              );
              targetUrl = `/profiles?profession=${encodeURIComponent(profession || '')}`;
              console.log('👷 Routing to professionals page:', targetUrl);
            } else if (isProperty) {
              // Route to properties page with title search
              targetUrl = `/find-properties?search=${encodeURIComponent(query)}`;
              console.log('🏠 Routing to properties page with title search:', targetUrl);
            } else {
              // Default to properties search with title search
              targetUrl = `/find-properties?search=${encodeURIComponent(query)}`;
              console.log('🔍 Default routing to properties page with title search:', targetUrl);
            }
            
            // Navigate to the determined URL
            try {
              router.push(targetUrl);
            } catch (error) {
              console.error('🚀 Navigation error:', error);
              // Fallback to window.location if router fails
              window.location.href = targetUrl;
            }
          } else {
            console.log('⚠️ Not in voice mode, skipping auto-navigation');
          }
          
          // If this is a final transcript (no interim results), prepare for search
          if (newTranscript === transcript) {
            console.log('✅ Final transcript confirmed, preparing for search');
          }
        } else {
          console.log('⚠️ Empty transcript received, not updating state');
        }
      })) {
        // Small delay to ensure cleanup is complete
        setTimeout(() => {
          if (managerRef.current && managerRef.current.start()) {
            setIsListening(true);
            console.log('✅ Voice recognition started successfully');

            // Start audio level monitoring for waveform animation
            (async () => {
              try {
                if (!navigator.mediaDevices) return;
                const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
                mediaStreamRef.current = stream;
                const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                audioContextRef.current = ctx as AudioContext;
                const source = ctx.createMediaStreamSource(stream);
                const analyser = ctx.createAnalyser();
                analyser.fftSize = 2048;
                analyser.smoothingTimeConstant = 0.2; // responsive
                analyserRef.current = analyser;
                source.connect(analyser);

                const dataArray = new Uint8Array(analyser.fftSize);
                let speaking = false;
                const speakOn = 0.06;
                const speakOff = 0.03;

                const tick = () => {
                  analyser.getByteTimeDomainData(dataArray);

                  // RMS around 128 center (-1..1)
                  let sum = 0;
                  for (let i = 0; i < dataArray.length; i++) {
                    const v = (dataArray[i] - 128) / 128;
                    sum += v * v;
                  }
                  const rms = Math.sqrt(sum / dataArray.length); // 0..1

                  // Boost mapping for visible amplitude
                  const boosted = Math.min(1, Math.pow(rms * 4.0, 1.05));

                  // Hysteresis to snap to flat when quiet
                  if (!speaking && boosted > speakOn) speaking = true;
                  else if (speaking && boosted < speakOff) speaking = false;

                  const target = speaking ? boosted : 0;

                  // Fast attack, controlled release
                  setInputLevel(prev => {
                    if (target > prev) {
                      const attack = 0.7;
                      return target * attack + prev * (1 - attack);
                    } else {
                      const release = 0.9;
                      return target * (1 - release) + prev * release;
                    }
                  });

                  rafRef.current = requestAnimationFrame(tick);
                };
                tick();
              } catch (e) {
                console.log('⚠️ Could not start level monitor:', e);
              }
            })();
          } else {
            setError('Failed to start voice recognition. Please try again.');
            console.error('❌ Failed to start voice recognition');
            isStartingRef.current = false;
          }
          isStartingRef.current = false;
        }, 100);
      } else {
        setError('Voice recognition is already active. Please wait.');
        isStartingRef.current = false;
      }
      
    } catch (err) {
      console.error('Error starting speech recognition:', err);
      setError('Failed to start voice recognition. Please check microphone permissions.');
      isStartingRef.current = false;
    }
  }, [isSupported, disabled, onTranscript, triggerAutoSearch, transcript, isVoiceMode, router]);

  const stopListening = useCallback(() => {
    if (managerRef.current) {
      managerRef.current.stop();
    }
    setIsListening(false);
    isStartingRef.current = false;
    // Keep voice mode true so 3s post-voice navigation still applies

    // Stop audio level monitor
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(t => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      try { audioContextRef.current.close(); } catch {}
      audioContextRef.current = null;
    }
    analyserRef.current = null;
    setInputLevel(0);
  }, [transcript, navigateToSearch]);

  const clearTranscript = useCallback(() => {
    setTranscript('');
    onTranscript('');
    setError(null);
  }, [onTranscript]);

  // Enhanced start listening with permission check
  const handleStartListening = useCallback(async () => {
    if (!isSupported || disabled || isStartingRef.current) return;
    
    try {
      console.log('🎤 Starting voice recognition process...');
      
      // Request microphone permission if not granted
      if (permissionStatus === 'denied') {
        setError('Microphone access denied. Please allow microphone access in your browser settings and refresh the page.');
        return;
      }
      
      if (permissionStatus === 'prompt' || permissionStatus === 'unknown') {
        console.log('🔐 Requesting microphone permission...');
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ 
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true
            } 
          });
          
          // Test the microphone by checking audio levels
          const audioContext = new AudioContext();
          const source = audioContext.createMediaStreamSource(stream);
          const analyser = audioContext.createAnalyser();
          source.connect(analyser);
          
          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteFrequencyData(dataArray);
          
          // Stop the test stream
          stream.getTracks().forEach(track => track.stop());
          audioContext.close();
          
          setPermissionStatus('granted');
          console.log('✅ Microphone permission granted and tested');
        } catch (err) {
          console.error('Microphone permission error:', err);
          setError('Microphone access denied. Please allow microphone access in your browser settings.');
          setPermissionStatus('denied');
          return;
        }
      }
      
      // Small delay to ensure everything is ready
      setTimeout(() => {
        startListening();
      }, 200);
      
    } catch (err) {
      console.error('Error in handleStartListening:', err);
      setError('Failed to access microphone. Please check your browser settings.');
    }
  }, [isSupported, disabled, isStartingRef.current, permissionStatus, startListening]);

  // Monitor listening state; navigate when it transitions to false with a valid transcript
  useEffect(() => {
    if (managerRef.current) {
      const checkListening = () => {
        const isActuallyListening = managerRef.current?.isListening() || false;
        
        // Detect transition from listening to not listening
        if (wasListeningRef.current && !isActuallyListening) {
          const q = transcript.trim();
          if (q && isVoiceMode) {
            console.log('🔄 Voice recognition stopped, ensuring navigation with transcript:', q);
            // Fallback navigation if immediate navigation didn't work
            setTimeout(() => {
              // Smart routing for fallback navigation
              const query = q.toLowerCase();
              let targetUrl = '';
              
              // Professional categories
              const professionalKeywords = [
                'engineer', 'electrician', 'plumber', 'painter', 'carpenter', 
                'mason', 'welder', 'loader', 'driver', 'agent', 'amin', 'others'
              ];
              
              // Property keywords
              const propertyKeywords = [
                'house', 'apartment', 'land', 'property', 'real estate', 'buy', 'sell',
                'rent', 'lease', 'home', 'building', 'construction', 'development'
              ];
              
              // Check if it's a professional search
              const isProfessional = professionalKeywords.some(keyword => 
                query.includes(keyword)
              );
              
              // Check if it's a property search
              const isProperty = propertyKeywords.some(keyword => 
                query.includes(keyword)
              );
              
              if (isProfessional) {
                // Route to professionals page with the specific profession
                const profession = professionalKeywords.find(keyword => 
                  query.includes(keyword)
                );
                targetUrl = `/profiles?profession=${encodeURIComponent(profession || '')}`;
                console.log('🔄 Fallback: Routing to professionals page:', targetUrl);
              } else if (isProperty) {
                // Route to properties page with title search
                targetUrl = `/find-properties?search=${encodeURIComponent(query)}`;
                console.log('🔄 Fallback: Routing to properties page with title search:', targetUrl);
              } else {
                // Default to properties search with title search
                targetUrl = `/find-properties?search=${encodeURIComponent(query)}`;
                console.log('🔄 Fallback: Default routing to properties page with title search:', targetUrl);
              }
              
              try {
                router.push(targetUrl);
              } catch (error) {
                console.error('🔄 Fallback navigation error:', error);
                window.location.href = targetUrl;
              }
            }, 1000); // 1 second delay as fallback
          }
        }
        
        // Update listening state
        if (isListening !== isActuallyListening) {
          setIsListening(isActuallyListening);
        }
        
        wasListeningRef.current = isActuallyListening;
      };

      const interval = setInterval(checkListening, 100);
      return () => clearInterval(interval);
    }
  }, [isListening, transcript, isVoiceMode, router]);

  // Remove the conflicting auto-navigation effect that was interfering with voice search

  if (!isSupported) {
    return (
      <div className={`flex items-center space-x-2 p-3 border rounded-lg bg-gray-100 text-gray-500 ${className}`}>
        <FaMicrophoneSlash className="text-gray-400" />
        <span className="text-sm">Voice search not supported</span>
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-2 group ${className}`}>
      {/* Voice Input Display */}
      <div className="flex-1 relative">
        <input
          type="text"
          value={transcript}
          onChange={(e) => {
            // User is typing: cancel any pending voice auto-navigation
            if (voiceNavigateTimeoutRef.current) {
              clearTimeout(voiceNavigateTimeoutRef.current);
              voiceNavigateTimeoutRef.current = null;
            }
            if (isVoiceMode) {
              setIsVoiceMode(false);
            }
            setTranscript(e.target.value);
            onTranscript(e.target.value);
            // In text mode, do not auto-navigate
          }}
          onKeyDown={(e) => {
            // Allow manual navigation on Enter key for text input
            if (e.key === 'Enter' && transcript.trim()) {
              e.preventDefault();
              const query = transcript.trim();
              if (query) {
                const encoded = encodeURIComponent(query);
                router.push(`/find-properties?search=${encoded}`);
              }
            }
          }}
          placeholder={isListening ? "Listening... Speak now" : placeholder}
          className="w-full p-3 border rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-lime-600"
          disabled={disabled}
        />
        
        {/* Voice auto-navigate indicator */}
        {isListening && isVoiceMode && transcript && (
          <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
            <div className="flex items-center space-x-1 text-xs text-blue-600">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              <span>Navigating shortly...</span>
            </div>
          </div>
        )}
        
        {/* Pending voice navigation indicator */}
        {!isListening && isVoiceMode && transcript && (
          <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
            <div className="flex items-center space-x-1 text-xs text-green-600">
              <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
               <span>Navigating now...</span>
            </div>
          </div>
        )}
        
        {/* Clear button when there's text */}
        {transcript && (
          <button
            onClick={clearTranscript}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            type="button"
          >
            ×
          </button>
        )}
      </div>

      {/* Voice Control Buttons */}
      <div className="flex items-center space-x-2">
        {!isListening ? (
          <button
            onClick={handleStartListening}
            disabled={disabled || isStartingRef.current || permissionStatus === 'denied'}
            className={`p-3 rounded-lg text-white transition-colors ${
              disabled || isStartingRef.current || permissionStatus === 'denied'
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-lime-600 hover:bg-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-600'
            }`}
            title={permissionStatus === 'denied' ? 'Microphone access denied' : 'Start voice search'}
            type="button"
          >
            <FaMicrophone />
          </button>
        ) : (
          <button
            onClick={stopListening}
            className="p-3 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-red-600"
            title="Stop listening"
            type="button"
          >
            <FaStop />
          </button>
        )}
        
        {/* Search icon button */}
        <button
          onClick={() => {
            const q = transcript.trim();
            if (!q) return;
            console.log('🔍 Search icon clicked with query:', q);
            // If still listening, stop first, then navigate
            if (managerRef.current?.isListening()) {
              managerRef.current.stop();
              setIsListening(false);
              setTimeout(() => {
                const encoded = encodeURIComponent(q);
                router.push(`/find-properties?search=${encoded}`);
              }, 150);
              return;
            }
            // For text input or stopped voice, navigate immediately
            const encoded = encodeURIComponent(q);
            router.push(`/find-properties?search=${encoded}`);
          }}
          disabled={!transcript.trim()}
          className={`p-3 rounded-lg text-white transition-colors ${
            !transcript.trim()
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-lime-600 hover:bg-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-600'
          }`}
          title="Search properties"
          type="button"
        >
          <FaSearch />
        </button>
      </div>

      {/* Status Indicator */}
      
      {/* Google-style voice overlay */}
      {isListening && isVoiceMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={stopListening} />

          <div className="relative z-10 w-full max-w-3xl mx-auto px-4 md:px-6">
            {/* Faux search bar at top to match mock */}
            <div className="mx-auto max-w-xl -mt-6 mb-6 md:mb-10">
              <div className="flex items-center bg-white/90 shadow rounded-xl px-4 py-2">
                <input
                  className="flex-1 bg-transparent outline-none text-slate-700 text-sm md:text-base placeholder-slate-400"
                  placeholder="Search"
                  disabled
                />
                <FaSearch className="text-slate-400" />
              </div>
            </div>

            <div className="bg-white/95 rounded-2xl shadow-2xl p-6 md:p-10 text-center">
              <div className="flex flex-col items-center space-y-6 md:space-y-8">
                {/* Listening label */}
                <p className="text-slate-600 text-lg md:text-xl">Listening...</p>

                {/* Animated waveform (blue) */}
                <div className="w-full max-w-2xl h-24 md:h-28 relative overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{
                      // @ts-ignore CSS var for amplitude scaling
                      ['--amp' as any]: `${Math.min(1, Math.max(0.15, inputLevel))}`,
                    }}
                  >
                    <ReactiveWave amplitude={inputLevel} />
                  </div>
                </div>

                {/* Transcript */}
                <div className="w-full">
                  <div className="min-h-[72px] md:min-h-[84px] px-4 py-4 rounded-2xl border bg-white text-slate-800 text-xl md:text-2xl font-semibold leading-relaxed text-center">
                    {transcript || 'Speak now'}
                  </div>
                </div>

                {/* Pulsing mic + controls */}
                <div className="flex items-center justify-center gap-3 md:gap-4">
                  <div className="relative">
                    {/* Concentric ripple rings */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <span className="ripple-ring"></span>
                      <span className="ripple-ring delay-200"></span>
                      <span className="ripple-ring delay-400"></span>
                    </div>
                    <div className="absolute inset-0 rounded-full animate-ping bg-lime-500/30" />
                    <div className="absolute inset-2 rounded-full animate-ping bg-lime-500/30 delay-150" />
                    <button
                      onClick={stopListening}
                      className="relative p-5 md:p-6 rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
                      title="Stop voice"
                      type="button"
                    >
                      <FaMicrophone className="text-2xl md:text-3xl" />
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      if (managerRef.current?.isListening()) managerRef.current.stop();
                      setIsListening(false);
                    }}
                    className="px-4 py-2 md:px-5 md:py-2 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
                    type="button"
                  >
                    Cancel
                  </button>
                </div>

                <p className="text-xs text-slate-400">Auto-navigating 3s after you stop speaking</p>
              </div>
            </div>
          </div>

          {/* Scoped styles for waveform and ripple animation */}
          <style jsx>{`
            .wave-group { transform: translateZ(0); }
            .wave {
              transform-origin: 50% 50%;
              animation: wave-move 3.5s linear infinite;
            }
            .wave-2 { animation-duration: 4.5s; animation-delay: -1.2s; }
            .wave-3 { animation-duration: 6s; animation-delay: -2s; }
            @keyframes wave-move {
              0% { transform: translateX(0) scaleY(calc(0.7 + var(--amp, 0.25))); }
              50% { transform: translateX(-60px) scaleY(calc(0.95 + var(--amp, 0.4))); }
              100% { transform: translateX(-120px) scaleY(calc(0.7 + var(--amp, 0.25))); }
            }
            .ripple-ring {
              position: absolute;
              width: 140px;
              height: 140px;
              border-radius: 9999px;
              background: radial-gradient(circle, rgba(37,99,235,0.12) 0%, rgba(37,99,235,0.08) 45%, rgba(37,99,235,0.02) 70%, transparent 80%);
              animation: ripple 2.4s ease-out infinite;
            }
            .ripple-ring.delay-200 { animation-delay: .2s; }
            .ripple-ring.delay-400 { animation-delay: .4s; }
            @keyframes ripple {
              0% { transform: scale(0.9); opacity: .7; }
              70% { transform: scale(1.6); opacity: .15; }
              100% { transform: scale(1.8); opacity: 0; }
            }
          `}</style>
        </div>
      )}

      
    </div>
  );
};

export default VoiceSearch; 