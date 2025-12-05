import { useState, useEffect } from 'react';
import { parseVoiceInput } from '../utils/voiceParser';

const VoiceInput = ({ onTaskParsed }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [recognition, setRecognition] = useState(null);
    const [isSupported, setIsSupported] = useState(true);

    useEffect(() => {
        // Check if browser supports Web Speech API
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setIsSupported(false);
            return;
        }

        // Initialize speech recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognitionInstance = new SpeechRecognition();

        recognitionInstance.continuous = true;
        recognitionInstance.interimResults = true;
        recognitionInstance.lang = 'en-US';

        recognitionInstance.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcriptPiece = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcriptPiece + ' ';
                } else {
                    interimTranscript += transcriptPiece;
                }
            }

            setTranscript(finalTranscript || interimTranscript);
        };

        recognitionInstance.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setIsRecording(false);
        };

        recognitionInstance.onend = () => {
            setIsRecording(false);
        };

        setRecognition(recognitionInstance);

        return () => {
            if (recognitionInstance) {
                recognitionInstance.stop();
            }
        };
    }, []);

    const toggleRecording = () => {
        if (!recognition) return;

        if (isRecording) {
            recognition.stop();
            setIsRecording(false);
        } else {
            setTranscript('');
            recognition.start();
            setIsRecording(true);
        }
    };

    const handleParse = () => {
        if (!transcript.trim()) return;

        const parsedTask = parseVoiceInput(transcript);
        if (parsedTask && onTaskParsed) {
            onTaskParsed(parsedTask);
            setTranscript('');
        }
    };

    if (!isSupported) {
        return (
            <div className="voice-input-container">
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    ⚠️ Voice input is not supported in your browser. Please use Chrome, Edge, or Safari.
                </p>
            </div>
        );
    }

    return (
        <div className={`voice-input-container ${isRecording ? 'recording' : ''}`}>
            <button
                className={`mic-button ${isRecording ? 'recording' : ''}`}
                onClick={toggleRecording}
                title={isRecording ? 'Stop recording' : 'Start recording'}
            >
                🎤
            </button>

            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-sm)' }}>
                {isRecording ? '🔴 Recording... Speak naturally' : 'Click the microphone to start voice input'}
            </p>

            {transcript && (
                <>
                    <div className={`voice-transcript ${transcript ? 'has-content' : ''}`}>
                        {transcript || 'Your speech will appear here...'}
                    </div>

                    <button
                        className="btn btn-primary mt-md"
                        onClick={handleParse}
                        disabled={!transcript.trim()}
                    >
                        ✨ Parse & Create Task
                    </button>
                </>
            )}
        </div>
    );
};

export default VoiceInput;
