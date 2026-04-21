import React, { useState, useCallback } from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator, Alert } from 'react-native';
import Voice, { SpeechResultsEvent, SpeechErrorEvent } from '@react-native-voice/voice';
import api from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { LANGUAGES } from '@tejj/utils';

interface VoiceMicButtonProps {
  onResult: (params: {
    originalText: string;
    englishText: string;
    keywords: string[];
    structured: Record<string, unknown>;
  }) => void;
  disabled?: boolean;
}

type VoiceState = 'idle' | 'listening' | 'processing';

export function VoiceMicButton({ onResult, disabled }: VoiceMicButtonProps) {
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const language = useAuthStore((s) => s.language);

  const langCode = LANGUAGES.find((l) => l.code === language)?.code ?? 'hi';
  // BCP-47 locale for Voice SDK
  const localeMap: Record<string, string> = {
    hi: 'hi-IN', te: 'te-IN', ta: 'ta-IN', kn: 'kn-IN',
    mr: 'mr-IN', bn: 'bn-IN', pa: 'pa-IN', en: 'en-IN',
  };
  const locale = localeMap[langCode] ?? 'hi-IN';

  const startListening = useCallback(async () => {
    if (disabled || voiceState !== 'idle') return;

    try {
      Voice.onSpeechResults = async (e: SpeechResultsEvent) => {
        const text = e.value?.[0];
        if (!text) return;

        setVoiceState('processing');
        try {
          const res = await api.post('/voice/transcribe-translate', {
            text,
            sourceLanguage: langCode,
          });
          onResult(res.data.data);
        } catch {
          Alert.alert('Voice Error', 'Could not process your speech. Please try again.');
        } finally {
          setVoiceState('idle');
        }
      };

      Voice.onSpeechError = (_e: SpeechErrorEvent) => {
        setVoiceState('idle');
      };

      await Voice.start(locale);
      setVoiceState('listening');
    } catch {
      setVoiceState('idle');
      Alert.alert('Microphone Error', 'Could not start voice input. Please check permissions.');
    }
  }, [disabled, voiceState, langCode, locale, onResult]);

  const stopListening = useCallback(async () => {
    await Voice.stop();
    setVoiceState('processing');
  }, []);

  const icons = { idle: '🎤', listening: '🔴', processing: '⏳' };
  const labels = { idle: 'Bolkar batao', listening: 'Sun raha hun...', processing: 'Samajh raha hun...' };

  return (
    <TouchableOpacity
      onPress={voiceState === 'listening' ? stopListening : startListening}
      disabled={disabled || voiceState === 'processing'}
      className={`flex-row items-center gap-2 px-4 py-2 rounded-xl border ${
        voiceState === 'listening' ? 'border-red-500 bg-red-900/20' : 'border-amber-500/40 bg-amber-500/10'
      }`}
      activeOpacity={0.8}
    >
      {voiceState === 'processing' ? (
        <ActivityIndicator size="small" color="#F59E0B" />
      ) : (
        <Text className="text-lg">{icons[voiceState]}</Text>
      )}
      <Text className={`text-sm ${voiceState === 'listening' ? 'text-red-400' : 'text-amber-400'}`}>
        {labels[voiceState]}
      </Text>
    </TouchableOpacity>
  );
}
