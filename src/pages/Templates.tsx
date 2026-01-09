import { Camera, Palette, Sparkles } from 'lucide-react';

const templates = [
  {
    title: 'Retrato al Aire Libre',
    description: 'Iluminación natural con contexto ambiental',
    preview: 'Fotografía de retrato en entorno natural al aire libre, iluminación dorada...'
  },
  {
    title: 'Toma de Estudio Cinemática',
    description: 'Configuración profesional de estudio con iluminación dramática',
    preview: 'Retrato de estudio con configuración de iluminación profesional, sombras dramáticas...'
  },
  {
    title: 'Moda Editorial',
    description: 'Composición de estilo revista de alta moda',
    preview: 'Fotografía de moda editorial, alto contraste, calidad de revista...'
  },
  {
    title: 'Candid Lifestyle',
    description: 'Captura auténtica y espontánea del momento',
    preview: 'Fotografía de lifestyle candid, expresiones naturales, estilo documental...'
  },
  {
    title: 'Headshot Corporativo',
    description: 'Estilo de retrato profesional empresarial',
    preview: 'Headshot corporativo profesional, fondo neutral, postura confiada...'
  },
  {
    title: 'Arte Figurativo',
    description: 'Enfoque creativo y conceptual',
    preview: 'Retrato de arte figurativo, iluminación creativa, composición artística, galería...'
  }
];

function Templates() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20">
      <div className="text-center mb-8 sm:mb-16">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">Plantillas Probadas</h1>
        <p className="text-sm sm:text-base text-gray-400">Estilos preconfigurados para resultados instantáneos</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {templates.map((template, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-xl p-4 sm:p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer group active:scale-[0.98] sm:hover:scale-[1.02]"
          >
            <div className="aspect-video rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 mb-3 sm:mb-4 flex items-center justify-center border border-white/5 group-hover:border-cyan-500/30 transition-colors">
              {index % 3 === 0 ? (
                <Camera className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-cyan-400/50" />
              ) : index % 3 === 1 ? (
                <Palette className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-cyan-400/50" />
              ) : (
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-cyan-400/50" />
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2 group-hover:text-cyan-400 transition-colors">
              {template.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4">
              {template.description}
            </p>
            <div className="text-xs text-gray-500 font-mono bg-black/30 rounded p-2 sm:p-3 border border-white/5 line-clamp-2">
              {template.preview}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Templates;
