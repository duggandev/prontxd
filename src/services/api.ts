const API_BASE_URL = import.meta.env.VITE_API_URL;

interface GeneratePromptResponse {
  prompt: string;
  success: boolean;
}

interface ApiError {
  message: string;
  status?: number;
}

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif'
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No se ha seleccionado ningún archivo' };
  }

  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return { 
      valid: false, 
      error: 'Formato no soportado. Usa JPG, PNG, WebP o GIF' 
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { 
      valid: false, 
      error: 'El archivo es demasiado grande. Máximo 10MB' 
    };
  }

  return { valid: true };
}

/**
 * Genera un prompt a partir de una imagen usando la API
 */
export async function generatePrompt(
  imageFile: File,
  signal?: AbortSignal
): Promise<GeneratePromptResponse> {

  const validation = validateImageFile(imageFile);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const formData = new FormData();
  formData.append('image', imageFile);

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/generate-prompt`, {
      method: 'POST',
      body: formData,
      signal,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.message || `Error del servidor: ${response.status}`,
        response.status
      );
    }

    const data: GeneratePromptResponse = await response.json();

    if (!data.success) {
      throw new Error('La API respondió con error');
    }

    if (!data.prompt || typeof data.prompt !== 'string') {
      throw new Error('Respuesta inválida de la API');
    }

    return data;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error;
    }

    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('No se pudo conectar con el servidor. Verifica tu conexión.');
    }

    throw error;
  }
}

/**
 * Clase de error personalizada para errores de API
 */
class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export type { GeneratePromptResponse, ApiError };
