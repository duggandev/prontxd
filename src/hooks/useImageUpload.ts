import { useState, useRef, useCallback } from 'react';
import { generatePrompt, validateImageFile } from '../services/api';

interface UseImageUploadReturn {
  // Estado
  file: File | null;
  preview: string | null;
  prompt: string | null;
  isLoading: boolean;
  error: string | null;
  
  // Acciones
  handleFileSelect: (file: File) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDragLeave: (e: React.DragEvent) => void;
  handleGenerate: () => Promise<void>;
  handleCopyPrompt: () => Promise<boolean>;
  clearFile: () => void;
  clearError: () => void;
  clearPrompt: () => void;
  resetAll: () => void;
  
  // Estado de drag
  isDragging: boolean;
}

export function useImageUpload(): UseImageUploadReturn {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  const abortControllerRef = useRef<AbortController | null>(null);

  const clearFile = useCallback(() => {
    // Cancelar petición en curso si existe
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    // Limpiar preview URL para evitar memory leaks
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFile(null);
    setPreview(null);
    setPrompt(null);
    setError(null);
    setIsLoading(false);
  }, [preview]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearPrompt = useCallback(() => {
    setPrompt(null);
  }, []);

  const resetAll = useCallback(() => {
    // Cancelar petición en curso si existe
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    // Limpiar preview URL para evitar memory leaks
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFile(null);
    setPreview(null);
    setPrompt(null);
    setError(null);
    setIsLoading(false);
  }, [preview]);

  const handleFileSelect = useCallback((selectedFile: File) => {
    // Validar archivo
    const validation = validateImageFile(selectedFile);
    if (!validation.valid) {
      setError(validation.error || 'Archivo inválido');
      return;
    }

    // Limpiar preview anterior
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    // Establecer nuevo archivo y preview
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setPrompt(null);
    setError(null);
  }, [preview]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!file) {
      setError('Por favor, selecciona una imagen primero');
      return;
    }

    // Cancelar petición anterior si existe
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Crear nuevo AbortController
    abortControllerRef.current = new AbortController();

    setIsLoading(true);
    setError(null);
    setPrompt(null);

    try {
      const response = await generatePrompt(file, abortControllerRef.current.signal);
      setPrompt(response.prompt);
    } catch (err) {
      // Ignorar errores de aborto
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }

      const errorMessage = err instanceof Error 
        ? err.message 
        : 'Error desconocido al generar el prompt';
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [file]);

  const handleCopyPrompt = useCallback(async (): Promise<boolean> => {
    if (!prompt) return false;

    try {
      await navigator.clipboard.writeText(prompt);
      return true;
    } catch {
      setError('No se pudo copiar al portapapeles');
      return false;
    }
  }, [prompt]);

  return {
    file,
    preview,
    prompt,
    isLoading,
    error,
    isDragging,
    handleFileSelect,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleGenerate,
    handleCopyPrompt,
    clearFile,
    clearError,
    clearPrompt,
    resetAll,
  };
}
