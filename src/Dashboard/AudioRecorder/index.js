import React, { useState, useRef } from 'react';

import './AudioRecorder.css'

function AudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);  // Estado para saber si se está grabando
  const [audioUrl, setAudioUrl] = useState(null);  // Estado para la URL del audio grabado
  const [audioBlob, setAudioBlob] = useState(null);  // Estado para almacenar el Blob de audio
  const mediaRecorderRef = useRef(null);  // Referencia para el MediaRecorder
  const audioStreamRef = useRef(null);  // Referencia para el stream de audio
  const recordedChunksRef = useRef([]);  // Referencia para almacenar los fragmentos de audio

  // Función para iniciar la grabación
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioStreamRef.current = stream;
      mediaRecorderRef.current = new MediaRecorder(stream);

      recordedChunksRef.current = [];  // Reinicia los fragmentos grabados
      mediaRecorderRef.current.ondataavailable = (event) => {
        recordedChunksRef.current.push(event.data);  // Almacena los datos del audio
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(recordedChunksRef.current, { type: 'audio/wav' });
        setAudioBlob(audioBlob);
        const audioUrl = URL.createObjectURL(audioBlob);
        setAudioUrl(audioUrl);  // Genera una URL para el audio grabado
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);  // Cambia el estado a grabando
    } catch (error) {
      console.error('Error al acceder al micrófono:', error);
    }
  };

  // Función para detener la grabación
  const stopRecording = () => {
    mediaRecorderRef.current.stop();  // Detiene la grabación
    audioStreamRef.current.getTracks().forEach(track => track.stop());  // Detiene el stream
    setIsRecording(false);  // Cambia el estado a no grabando
  };

  // Función para descargar el archivo de audio
  const downloadAudio = () => {
    const link = document.createElement('a');
    link.href = audioUrl;
    link.download = 'grabacion.wav';  // Nombre del archivo de audio
    link.click();  // Dispara el click para descargar el archivo
  };

  return (
    <div className="audio-recorder-container">
      <h1>Grabador de Sonido</h1>
      <button 
        onClick={startRecording} 
        disabled={isRecording}
      >
        Iniciar Grabación
      </button>
      <button 
        onClick={stopRecording} 
        disabled={!isRecording}
      >
        Detener Grabación
      </button>

      {audioUrl && (
        <div>
          <h3>Audio grabado:</h3>
          <audio controls src={audioUrl}></audio>
          <button onClick={downloadAudio}>Descargar Grabación</button>
        </div>
      )}
    </div>
  );
}

export { AudioRecorder };
