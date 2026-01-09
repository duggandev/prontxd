import React, { useRef, useState } from 'react';
import { Upload, Copy, Image as ImageIcon, X, Loader2, Check, AlertCircle, RefreshCw, Trash2 } from 'lucide-react';
import { useImageUpload } from '../hooks/useImageUpload';

function Home() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultSectionRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const {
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
    resetAll,
  } = useImageUpload();

  const onCopy = async () => {
    const success = await handleCopyPrompt();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
    // Reset input para permitir seleccionar el mismo archivo
    e.target.value = '';
  };

  const onGenerate = async () => {
    // Primero iniciar la generación
    handleGenerate();
    // Pequeño delay para asegurar que el estado se actualice y luego scroll
    setTimeout(() => {
      resultSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-24 pb-16 sm:pb-32">
        <div className="text-center mb-8 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent leading-tight px-2">
            Convierte Imágenes en Prompts Perfectos
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed px-4">
            Carga una imagen de referencia y genera un prompt detallado listo para IA
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-white/10 backdrop-blur-sm hover:border-cyan-500/30 transition-all duration-300">
            {/* Mensaje de error */}
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm flex-1">{error}</p>
                <button 
                  onClick={clearError}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Área de drop / preview */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={onFileInputChange}
              className="hidden"
            />

            {!preview ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-xl p-8 sm:p-12 md:p-16 mb-4 sm:mb-6 transition-all duration-300 cursor-pointer group
                  ${isDragging 
                    ? 'border-cyan-400 bg-cyan-500/10' 
                    : 'border-white/20 hover:border-cyan-500/50'
                  }`}
              >
                <div className="flex flex-col items-center gap-3 sm:gap-4">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center transition-transform duration-300
                    ${isDragging ? 'scale-110' : 'group-hover:scale-110'}`}
                  >
                    <Upload className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-cyan-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">
                      {isDragging ? 'Suelta la imagen aquí' : 'Carga imagen de referencia'}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-400">Toca para seleccionar o arrastra</p>
                    <p className="text-xs text-gray-500 mt-1 sm:mt-2">JPG, PNG, WebP, GIF • Máx 10MB</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative mb-4 sm:mb-6 rounded-xl overflow-hidden border border-white/10">
                <img 
                  src={preview} 
                  alt="Vista previa" 
                  className="w-full h-48 sm:h-56 md:h-64 object-cover"
                />
                <button
                  onClick={clearFile}
                  disabled={isLoading}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors disabled:opacity-50"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/50 text-xs text-white">
                  {file?.name}
                </div>
              </div>
            )}

            <div className="text-center mb-6">
              <p className="text-sm text-gray-400">
                Rostro e identidad preservados de tu sujeto
              </p>
            </div>

            <button 
              onClick={onGenerate}
              disabled={!file || isLoading}
              className={`w-full py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 shadow-lg flex items-center justify-center gap-2 sm:gap-3
                ${!file || isLoading
                  ? 'bg-gray-600 cursor-not-allowed shadow-none'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 shadow-cyan-500/20 hover:shadow-cyan-500/40 active:scale-[0.98] sm:hover:scale-[1.02]'
                }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                  <span className="text-sm sm:text-base">Generando...</span>
                </>
              ) : (
                'Generar Prompt'
              )}
            </button>

            {/* Botones de acción adicionales */}
            {(file || prompt) && (
              <div className="flex gap-3 mt-4">
                {prompt && (
                  <button
                    onClick={onGenerate}
                    disabled={isLoading}
                    className="flex-1 py-3 rounded-xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                    Regenerar
                  </button>
                )}
                <button
                  onClick={resetAll}
                  disabled={isLoading}
                  className="flex-1 py-3 rounded-xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/50 text-gray-300 hover:text-red-400 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Trash2 className="w-4 h-4" />
                  Limpiar todo
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section ref={resultSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20">
        <div className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="aspect-square max-h-[300px] sm:max-h-none rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 flex items-center justify-center overflow-hidden">
              {preview ? (
                <img 
                  src={preview} 
                  alt="Imagen cargada" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center text-gray-500 p-4">
                  <ImageIcon className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-4 opacity-50" />
                  <p className="text-xs sm:text-sm">La vista previa aparecerá aquí</p>
                </div>
              )}
            </div>

            <div className="flex flex-col min-h-[250px] sm:min-h-[300px]">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span className="text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider">Prompt Generado</span>
                <button 
                  onClick={onCopy}
                  disabled={!prompt}
                  className={`p-2 rounded-lg transition-all border group
                    ${prompt 
                      ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-cyan-500/50' 
                      : 'bg-white/5 border-white/5 cursor-not-allowed opacity-50'
                    }`}
                >
                  {copied ? (
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  )}
                </button>
              </div>

              <div className="flex-1 bg-black/40 rounded-xl p-4 sm:p-6 border border-white/10 font-mono text-xs sm:text-sm leading-relaxed text-gray-300 overflow-y-auto max-h-64 sm:max-h-96">
                {isLoading ? (
                  <div className="flex items-center gap-3 text-cyan-400">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analizando imagen...</span>
                  </div>
                ) : prompt ? (
                  <p className="whitespace-pre-wrap">{prompt}</p>
                ) : (
                  <p className="text-gray-500 italic">
                    Tu prompt generado aparecerá aquí después de cargar una imagen...
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
