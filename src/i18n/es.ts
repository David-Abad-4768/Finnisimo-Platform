import type { TranslationDictionary } from '@/i18n/types'

export const es: TranslationDictionary = {
  meta: {
    siteName: 'finnisimo-platform',
    organization: 'SoftFinn',
    tagline: 'Producción programática de video y APIs para desarrolladores',
  },
  nav: {
    overview: 'Producto',
    deployment: 'Despliegue',
    architecture: 'Arquitectura',
    research: 'Investigación',
    github: 'GitHub',
    toggleThemeToDark: 'Cambiar a modo oscuro',
    toggleThemeToLight: 'Cambiar a modo claro',
    languageLabel: 'Seleccionar idioma',
    primaryNavLabel: 'Navegación principal',
    mobileNavLabel: 'Navegación móvil',
  },
  hero: {
    eyebrow: 'SOFTFINN · FINNISIMO PLATFORM',
    headline:
      'Producción de video y APIs para generar videos asistidos por IA que no parecen hechos con IA.',
    subheadline:
      'finnisimo-platform es el motor comercial y la API de SoftFinn para producir videos promocionales, documentales asistidos por IA y piezas de marca multiformato (16:9 y 9:16), disponible vía Cloud API administrada o instalado 100% local en tu propia infraestructura GPU.',
    primaryCta: 'Probar Sandbox de la API',
    secondaryCta: 'Ver Cloud vs. On-Premise',
    deployQuickLabel: 'Modo de Ejecución',
    deployCloudTab: 'Cloud API',
    deployLocalTab: 'Local / On-Premise',
    deployCloudReadout:
      'POST api.softfinn.cloud/v1/videos/generate -> MP4 firmado S3/MinIO + entrega por Webhook',
    deployLocalReadout:
      'docker compose --profile cuda-local up -> VPC Privada · Cero Fuga de Datos · GPUs CUDA Locales',
    specTiles: [
      {
        kicker: 'IA MULTI-MODELO',
        value: 'Gemini (Neon · Hydrogen · Carbon) · Claude · Mistral',
      },
      {
        kicker: 'DESPLIEGUE SOBERANO',
        value: 'Cloud REST API o 100% Local On-Premise GPU',
      },
      {
        kicker: 'FORMATOS BROADCAST',
        value: 'Documentales 16:9 y Reels Comerciales 9:16',
      },
      {
        kicker: 'AUDIO PROPIO',
        value: 'F5-TTS Local · StyleTTS2 · Sincronía WhisperX',
      },
    ],
    studioStageLabel: 'MONITOR DE ESTUDIO TÁCTICO · COMPOSITOR REMOTION',
    studioLiveBadge: '30.00 FPS · SINCRONIZADO',
    formatDocumentary: '16:9 Documental',
    formatPromo: '9:16 Reel Comercial',
    playLabel: 'Reproducir vista previa',
    pauseLabel: 'Pausar vista previa',
    restartLabel: 'Reiniciar línea de tiempo',
    timelineLabel: 'Mover línea de tiempo',
    attributionPrefix: 'Stack del fotograma activo',
  },
  deployment: {
    eyebrow: '// SEC.02 — DESPLIEGUE_Y_SOBERANIA',
    heading: 'Despliegue Flexible y Protección Total: Cloud API o Instalación Local (On-Premise).',
    description:
      'Despliega el motor de producción de video de SoftFinn donde exija tu política de seguridad: como REST API administrada sin mantenimiento o instalado en tu propia VPC privada, servidores de estudio o estaciones NVIDIA CUDA locales.',
    switchLabel: 'Arquitectura de despliegue',
    cloudTab: 'Cloud API (Quickstart)',
    localTab: 'Local On-Premise (Docker / CUDA)',
    cloudOption: {
      badge: 'OPCIÓN A · CLOUD ADMINISTRADO',
      title: 'SoftFinn Managed Cloud API',
      subtitle: 'Cero gestión de infraestructura · REST API + Webhooks',
      statusBadge: 'MANAGED_CLOUD: REST + WEBHOOKS',
      summary:
        'Conecta directamente a POST /v1/videos/generate para automatizar campañas promocionales, videos explicativos y piezas bilingües con escalado automático.',
      points: [
        {
          title: 'Integración en Un Solo Endpoint',
          detail:
            'Dispara investigación multi-modelo, locución y renderizado 16:9 y 9:16 desde cualquier backend o flujo CI.',
        },
        {
          title: 'Webhooks Firmados y Entrega S3',
          detail:
            'Recibe eventos criptográficos al aprobar auditoría y URLs MP4 inmutables listas para pauta o publicación.',
        },
        {
          title: 'Renderizado Elástico Multiformato',
          detail:
            'Escala variantes verticales 9:16 y capítulos 16:9 en paralelo sin administrar flotas GPU internas.',
        },
        {
          title: 'Brand Kits Administrados',
          detail:
            'Bloquea tipografía, zonas seguras y paleta de marca por espacio de trabajo en inglés y español.',
        },
      ],
      codeTitle: 'Cloud API · Petición Quickstart',
    },
    localOption: {
      badge: 'OPCIÓN B · EDICIÓN SOBERANA',
      title: 'Edición Local / On-Premise Soberana',
      subtitle: 'Instala en tu VPC privada, servidores propios o GPUs NVIDIA CUDA locales',
      statusBadge: 'DATA_BOUNDARY: 100% PRIVATE',
      summary:
        'Diseñada para máxima privacidad de proyectos y protección de propiedad intelectual. Ejecuta todo el stack Docker / Kubernetes dentro de tu perímetro de red.',
      points: [
        {
          title: 'Cero Fuga de Datos',
          detail:
            'Lanzamientos no anunciados, guiones confidenciales, brand kits y material documental propietario nunca salen de tu red.',
        },
        {
          title: 'Soberanía de Voz y Alineación Local',
          detail:
            'Ejecuta F5-TTS, StyleTTS2, IndexTTS-2.5-Pro, WhisperX y Remotion 100% local en GPUs dedicadas con MinIO y Apache Kafka privados.',
        },
        {
          title: 'Control Híbrido o Air-Gapped de LLMs',
          detail:
            'Conecta modelos de frontera (Gemini, Claude, Mistral) por endpoints empresariales privados o enruta flujos sensibles localmente.',
        },
        {
          title: 'Propiedad Total de Marca y Auditoría',
          detail:
            'Las plantillas deterministas de Remotion y los registros de auditoría se versionan en los repositorios Git propios del cliente.',
        },
      ],
      codeTitle: 'Local On-Premise · Docker Compose + Stack CUDA Privado',
    },
    copyButton: 'Copiar',
    copiedButton: 'Copiado',
  },
  techStack: {
    eyebrow: '// SEC.04 — STACK_TECNOLOGICO',
    heading: 'Impulsado por infraestructura real de IA, cómputo GPU y renderizado determinista.',
    description:
      'Cada etapa de finnisimo-platform opera sobre ingeniería real y auditable: desde orquestación multi-modelo y pipelines locales de voz en CUDA hasta servicios en .NET Aspire y renderizado exacto en Remotion.',
    filterAll: 'Todos',
    filterAriaLabel: 'Filtrar pilar del stack tecnológico',
  },
  solutions: {
    eyebrow: '// SEC.01 — SOLUCIONES_COMERCIALES',
    heading: 'Formatos de producción e infraestructura de video B2B de SoftFinn.',
    description:
      'Contrata piezas terminadas listas para pauta o integra el motor completo de renderizado mediante REST API y webhooks.',
    deliverableLabel: 'Entregable principal',
    scopeLabel: 'Alcance de producción',
    items: [
      {
        index: '01 · COMERCIAL',
        title: 'Videos Promocionales y Comerciales',
        subtitle: 'Lanzamientos de producto, anuncios sociales y spots de marca',
        deliverable: 'Anuncios verticales 9:16 y piezas de marca 16:9 listas para pauta',
        description:
          'Spots promocionales fijados a tipografía exacta de marca, paletas controladas, gráficos en movimiento nítidos y locución natural EN/ES, sin parpadeos generativos ni texto deformado.',
        formats: ['9:16 Reels / TikTok / Shorts', '16:9 Spots de Marca', 'Brand Kits'],
      },
      {
        index: '02 · DOCUMENTAL',
        title: 'Documentales Asistidos por IA',
        subtitle: 'Narrativa extensa investigada y respaldada por auditoría entre modelos',
        deliverable: 'Documentales 16:9 por capítulos con citas verificadas y subtítulos exactos',
        description:
          'Periodismo técnico y documentales investigados en vivo, auditados entre Gemini, Claude y Mistral, y narrados con cadencia documental sobria.',
        formats: ['16:9 Formato Largo', 'Verificación Multi-Modelo', 'Ritmo por Capítulos'],
      },
      {
        index: '03 · API B2B',
        title: 'API de Generación de Video B2B',
        subtitle: 'Endpoints REST y webhooks firmados para agencias, startups y medios',
        deliverable: 'Trabajos MP4 asíncronos entregados vía URLs S3 y webhooks',
        description:
          'Dispara el pipeline completo de investigación, auditoría editorial, voz neuronal propia y renderizado determinista desde tu propio backend con contratos JSON tipados.',
        formats: ['POST /v1/videos/generate', 'Webhooks Firmados', 'Bilingüe EN/ES'],
      },
    ],
  },
  examples: {
    eyebrow: '// SEC.03 — PRODUCCION_REAL',
    heading: 'Producciones reales en Remotion junto a nuestro simulador interactivo.',
    description:
      'Explora renders panorámicos reales en 16:9, seis composiciones verticales 9:16 derivadas de guiones técnicos auditados y simulaciones comerciales interactivas con subtítulos sincronizados por palabra.',
    filterAll: 'Todas las Salidas',
    filterLong: 'Proyectos Largos (16:9)',
    filterShorts: 'Shorts Reales (6)',
    filterSimulator: 'Simulador Interactivo',
    longSectionTitle: 'Proyectos Largos Reales en Remotion (16:9)',
    longSectionSubtitle:
      'Producciones técnicas en 2560×1440 a 60 fps compiladas de extremo a extremo desde investigación auditada, locución propia y alineación WhisperX.',
    longChaptersLabel: 'Ir al capítulo',
    longPlayOverlay: 'Reproducir Master 2K 60fps',
    longSourceSpecNote: 'Arquitectura multi-formato enlazada con la serie de 6 Shorts verticales abajo.',
    shortsSectionTitle: 'Serie de Shorts Verticales (9:16 · 6 Composiciones Remotion)',
    shortsSectionSubtitle:
      'Seis composiciones verticales independientes en 1440×2560 compiladas desde el mismo grafo de investigación para YouTube Shorts, TikTok e Instagram Reels.',
    shortsCompositionBadge: 'COMPOSICIÓN REMOTION 9:16',
    shortsScenesUnit: 'escenas',
    simulatorSectionTitle: 'Simulador Interactivo de Storyboard y Forma de Onda',
    simulatorSectionSubtitle:
      'Alterna entre anuncios verticales, documentales y campañas bilingües por API con subtítulos en vivo y forma de onda vocal.',
    playLabel: 'Reproducir',
    pauseLabel: 'Pausar',
    muteLabel: 'Silenciar',
    unmuteLabel: 'Activar sonido',
    audioTrackLabel: 'Pista de narración',
    soundOnLabel: 'Audio de pulso activo',
    soundOffLabel: 'Audio de pulso silenciado',
    waveformLabel: 'Forma de onda de voz sintetizada',
    interactiveCanvasBadge: 'REEL INTERACTIVO EN VIVO',
    cases: {
      'launch-ad': {
        badge: '9:16 Vertical · 15s',
        title: 'Anuncio de Lanzamiento',
        subtitle: 'Comercial de alto ritmo con tipografía fiel a la marca',
        description:
          'Diseñado para Reels, TikTok y Shorts respetando zonas seguras, identidad cromática y ganchos sincronizados por palabra.',
      },
      'tech-doc': {
        badge: '16:9 Panorámico · Capítulo',
        title: 'Documental Técnico Asistido por IA',
        subtitle: 'Ritmo documental sobrio respaldado por fuentes citadas',
        description:
          'Investigado y auditado con Gemini Hydrogen, Claude y Mistral, con capas de datos legibles y plecas editoriales limpias.',
      },
      'bilingual-api': {
        badge: '16:9 + 9:16 · EN / ES',
        title: 'Campaña Bilingüe por API',
        subtitle: 'Una llamada genera salidas localizadas EN y ES',
        description:
          'Muestra un único brief estructurado compilando cuatro entregables sincronizados mientras preserva tecnicismos e identidad vocal.',
      },
    },
  },
  apiExplorer: {
    eyebrow: '// SEC.05 — SANDBOX_API_VIDEO',
    heading: 'Simula generación de video multi-modelo en vivo.',
    description:
      'Selecciona una plantilla comercial, inspecciona la petición en cURL, TypeScript o Python y ejecuta el flujo en tiempo real para observar el enrutamiento de modelos, la síntesis vocal y el despacho del webhook.',
    presetListLabel: 'Plantillas comerciales de la API',
    requestLabel: 'Petición · POST /v1/videos/generate',
    responseLabel: 'Payload de Webhook y Entregables',
    streamLabel: 'Flujo de Ejecución del Pipeline en Vivo',
    runButton: 'Simular Generación',
    runningButton: 'Ejecutando pipeline…',
    rerunButton: 'Ejecutar de Nuevo',
    previewOutputButton: 'Ver en Reproductor de Estudio',
    idleHint:
      'Haz clic en "Simular Generación" para transmitir en vivo las etapas de Kafka y recibir la respuesta JSON firmada.',
    completedBadge: '200 OK · WEBHOOK ENTREGADO',
    copyButton: 'Copiar',
    copiedButton: 'Copiado',
    presets: {
      'promo-9x16': {
        title: 'Spot Promocional (9:16)',
        subtitle: 'Campaña vertical para redes · Perfil de voz en español',
        summary:
          'Genera un spot de 1080×1920 respetando zonas seguras de Reels, TikTok y Shorts con tipografía de marca y ritmo comercial.',
      },
      'documentary-16x9': {
        title: 'Documental IA (16:9)',
        subtitle: 'Formato largo por capítulos · Auditoría estricta',
        summary:
          'Enruta investigación en Gemini Hydrogen, estructura narrativa en Claude y verificación factual en Mistral antes de renderizar en 1920×1080.',
      },
      'product-bilingual': {
        title: 'Explicativo Bilingüe (EN/ES)',
        subtitle: 'Doble formato (16:9 + 9:16) · Identidad vocal compartida',
        summary:
          'Compila un brief auditado en cuatro entregables MP4 sincronizados en inglés y español.',
      },
    },
  },
  antiAi: {
    eyebrow: '// SEC.06 — SENAL_VS_RUIDO',
    heading: 'Comparación lado a lado frente a generadores genéricos de video IA.',
    description:
      'Alterna cada disciplina para inspeccionar por qué las herramientas de un solo prompt fallan en producción comercial y cómo finnisimo-platform lo resuelve de forma determinista.',
    modeCompare: 'Vista Dividida',
    modeGeneric: 'IA Genérica',
    modePlatform: 'finnisimo-platform',
    items: [
      {
        id: 'script',
        index: '01 · GUION Y PRECISIÓN',
        tabLabel: 'Guion y Precisión Factual',
        title: 'Auditoría Multi-Modelo vs. Alucinaciones de Un Solo Prompt',
        subtitle: 'Verificación con Gemini Neon / Hydrogen / Carbon + Claude + Mistral',
        genericLabel: 'Herramienta Genérica de IA',
        genericDetail:
          'La redacción en un solo prompt recicla frases huecas e inventa cifras sin cadena verificable de fuentes.',
        genericSampleHeadline: '"¡Descubre el futuro de la fibra veloz hoy mismo!"',
        genericSampleBody:
          'Cifra sin fuente: "Los cables submarinos transmiten el 99.99% a 500x velocidad." Tono cliché, cero citas, multiplicador inventado.',
        genericIssues: ['Sin recuperación primaria', 'Puntos ciegos de un solo modelo', 'Relleno promocional cliché'],
        platformLabel: 'finnisimo-platform',
        platformDetail:
          'Separa investigación en vivo (Gemini Neon / Hydrogen), narrativa editorial (Claude) y auditoría factual independiente (Gemini Carbon / Mistral) antes del cómputo multimedia.',
        platformSampleHeadline: '"Los enlaces ópticos submarinos sostienen el tráfico intercontinental de inferencia."',
        platformSampleBody:
          'Fuente verificada contra dossier TeleGeography + IEEE. El reporte registra 14/14 afirmaciones validadas antes de sintetizar audio.',
        platformProofs: ['Compuerta de auditoría entre modelos', 'Dossier de fuentes inmutable', 'Registro explícito de verificación'],
        tags: ['Gemini Neon / Hydrogen / Carbon', 'Claude', 'Mistral'],
      },
      {
        id: 'voice',
        index: '02 · VOZ Y CADENCIA',
        tabLabel: 'Voz y Cadencia',
        title: 'Voces Bilingües Propias vs. TTS Robótico de Catálogo',
        subtitle: 'F5-TTS, StyleTTS2, IndexTTS-2.5-Pro + sincronía WhisperX al milisegundo',
        genericLabel: 'Herramienta Genérica de IA',
        genericDetail:
          'Las voces comerciales de catálogo aplanan la entonación, pronuncian mal tecnicismos y desfasan los subtítulos.',
        genericSampleHeadline: 'Voz Nube de Catálogo · Prosodia Plana',
        genericSampleBody:
          'Pronuncia mal "Remotion" y "MinIO"; los bloques de subtítulos se retrasan 450 ms en cambios de idioma.',
        genericIssues: ['Timbre reconocible de stock', 'Costo recurrente por carácter', 'Deriva heurística de subtítulos'],
        platformLabel: 'finnisimo-platform',
        platformDetail:
          'Sintetiza locución bilingüe EN/ES con checkpoints neuronales propios ajustados localmente y alineación forzada por fonema con WhisperX.',
        platformSampleHeadline: 'Checkpoint Propio EN/ES · Master -16 LUFS',
        platformSampleBody:
          'Identidad vocal consistente en inglés y español con intervalos exactos start_ms/end_ms que gobiernan cada corte visual.',
        platformProofs: ['F5-TTS / StyleTTS2 / IndexTTS-2.5-Pro', 'Alineación forzada WhisperX', 'Identidad vocal EN/ES unificada'],
        tags: ['F5-TTS', 'StyleTTS2', 'IndexTTS-2.5-Pro', 'WhisperX'],
      },
      {
        id: 'visuals',
        index: '03 · INTEGRIDAD VISUAL',
        tabLabel: 'Integridad Visual',
        title: 'Fotogramas Deterministas en Remotion vs. Video Difuso',
        subtitle: 'Tipografía exacta por fotograma, geometría de marca y movimiento limpio',
        genericLabel: 'Herramienta Genérica de IA',
        genericDetail:
          'El video por difusión derrite el texto en pantalla, parpadea entre cuadros y rompe colores y proporciones de marca.',
        genericSampleHeadline: 'Píxeles Inestables de Difusión',
        genericSampleBody:
          'Etiquetas deformadas ("S0FTF1NN"), recorte errático y tipografía ilegible al reproducir en móvil.',
        genericIssues: ['Texto derretido en pantalla', 'Parpadeo temporal de fotogramas', 'Geometría de marca rota'],
        platformLabel: 'finnisimo-platform',
        platformDetail:
          'Renderiza cada fotograma por código con Remotion a partir de manifiestos tipados, garantizando tipografía nítida y encuadre exacto en 16:9 y 9:16.',
        platformSampleHeadline: 'Compositor Determinista React-a-MP4 a 30 fps',
        platformSampleBody:
          'Tokens exactos #19295A / #2E7BFF, gráficos vectoriales nítidos y hashes de escena reproducibles en ambos formatos.',
        platformProofs: ['Compositor de fotogramas Remotion', 'Tipografía fiel a la marca', 'Zonas seguras 16:9 y 9:16'],
        tags: ['Remotion', '1920×1080 y 1080×1920', 'Determinista'],
      },
    ],
  },
  company: {
    eyebrow: '// SEC.07 — FUNDADOR_Y_ORIGEN',
    heading: 'Ingeniería desarrollada por SoftFinn en México.',
    founderLabel: 'Fundador e Ingeniero de Software',
    founderName: 'Jonathan David Abad Estrada',
    founderRole: 'Fundador de SoftFinn y Creador de finnisimo-platform',
    originLabel: 'Origen',
    originValue: 'Ingeniero de Software · México',
    educationLabel: 'Universidad',
    educationValue: 'Egresado de Jala University',
    founderNoteLabel: 'Criterio de ingeniería',
    founderNote:
      'Desde México, SoftFinn construye infraestructura soberana de video asistido por IA y APIs para equipos de medios, agencias y startups globales, combinando orquestación multi-modelo, voces bilingües propias y renderizado determinista.',
    contactHeading: 'Contacto Técnico y Comercial Directo',
    emailLabel: 'Correo Oficial',
    phoneLabel: 'Teléfono / WhatsApp (México)',
    githubLabel: 'GitHub',
    socialChannelsLabel: 'Canales Oficiales',
    websitesLabel: 'Sitios web',
    whatsappAction: 'WhatsApp',
    callAction: 'Llamar',
    copyAction: 'Copiar',
    copiedAction: 'Copiado',
    architectureLinkLabel: 'Inspeccionar arquitectura interna Kafka / MinIO',
    researchLinkLabel: 'Leer notas técnicas de voz local y alineación',
  },
  pipeline: {
    eyebrow: '01 · Inspector Interactivo del Pipeline',
    heading: 'Cinco etapas desacopladas desde la recuperación hasta el fotograma determinista.',
    description:
      'Selecciona cualquier etapa para inspeccionar su stack de ejecución, el contrato de artefactos en MinIO, la frontera de aislamiento ante fallos y el esquema real del evento en Kafka.',
    stageListLabel: 'Etapas del pipeline',
    stackLabel: 'Stack de ejecución',
    runtimeLabel: 'Plano de cómputo',
    kafkaTopicLabel: 'Topic de Kafka',
    minioContractLabel: 'Contrato de artefactos en MinIO',
    rationaleLabel: 'Justificación de ingeniería',
    failurePolicyLabel: 'Aislamiento y política de reintentos',
    payloadLabel: 'Payload del evento en Kafka',
    copyButton: 'Copiar JSON',
    copiedButton: 'Copiado',
    stages: {
      research: {
        stepLabel: 'Etapa 01',
        title: 'Investigación Automatizada y Síntesis',
        shortName: 'Investigación y Síntesis',
        runtimeLabel: 'API en Nube · Worker en Python',
        summary:
          'Recupera documentación técnica primaria mediante Tavily y redacta borradores estructurados bilingües con gemini-3.5-flash-lite.',
        rationale:
          'Separar la recuperación web de la síntesis del guion conserva las URLs fuente y los extractos crudos en un dossier inmutable. Las etapas posteriores nunca vuelven a consultar la web; cada afirmación queda trazada a la captura exacta recolectada al inicio del trabajo.',
        artifactDescription:
          'Escribe dossiers de fuentes y borradores de guion en JSON estructurado (EN/ES) indexados por job_id y digest SHA-256.',
        failurePolicy:
          'Clave idempotente por job_id; backoff exponencial ante límites de tasa antes de enrutar trabajos agotados a pipeline.research.dlq.',
      },
      audit: {
        stepLabel: 'Etapa 02',
        title: 'Auditoría Editorial y Factual Independiente',
        shortName: 'Compuerta de Auditoría',
        runtimeLabel: 'API en Nube · Verificador entre Modelos',
        summary:
          'Audita cada afirmación factual, fórmula y transición estructural mediante mistral-medium-2604 antes de asignar cómputo de GPU o renderizado.',
        rationale:
          'Emplear una familia de modelos distinta para la verificación rompe los puntos ciegos de un solo modelo. Los guiones con afirmaciones sin respaldo se corrigen con marcas explícitas o se rechazan antes de consumir inferencia TTS y ciclos de render.',
        artifactDescription:
          'Publica guiones verificados y un archivo audit_report.json con afirmaciones señaladas, revisiones aplicadas y veredicto de aprobación.',
        failurePolicy:
          'Compuerta estricta: los guiones rechazados se emiten a pipeline.audit.rejected para revisión o re-investigación; las etapas posteriores no se disparan.',
      },
      synthesis: {
        stepLabel: 'Etapa 03',
        title: 'Síntesis de Voz Local Ajustada (EN/ES)',
        shortName: 'TTS Neuronal Local',
        runtimeLabel: 'CUDA Local · Worker GPU PyTorch',
        summary:
          'Genera pistas de narración bilingüe EN/ES con modelos F5-TTS, StyleTTS2 e IndexTTS-2.5-Pro ajustados localmente sobre datasets propios en transcripts.tsv.',
        rationale:
          'Ejecutar checkpoints TTS de pesos abiertos en infraestructura GPU local elimina el cobro recurrente por carácter, evita cambios silenciosos de voz en proveedores externos y mantiene una identidad vocal bilingüe estable entre videos largos y cortos.',
        artifactDescription:
          'Almacena pistas WAV PCM mono a 24 kHz normalizadas a -16 LUFS para mezcla determinista en etapas posteriores.',
        failurePolicy:
          'Errores CUDA OOM o anomalías de vocoder disparan reintentos acotados con registro de semilla determinista; cada segmento fallido se aísla sin contaminar el lote.',
      },
      alignment: {
        stepLabel: 'Etapa 04',
        title: 'Alineación Forzada a Nivel de Palabra',
        shortName: 'Alineación con WhisperX',
        runtimeLabel: 'CUDA Local · Alineador Forzado',
        summary:
          'Alinea las pistas de audio sintetizadas contra los tokens del guion auditado mediante WhisperX para emitir límites por palabra con precisión de milisegundos.',
        rationale:
          'La sincronización heurística deriva con terminología técnica, identificadores de código y cambios de idioma. La alineación forzada a nivel de fonema entrega intervalos exactos start_ms y end_ms que gobiernan cambios de escena, bloques de código y subtítulos dinámicos.',
        artifactDescription:
          'Escribe arreglos de marcas temporales por palabra e idioma con puntajes de confianza y disparadores visuales ligados al guion auditado.',
        failurePolicy:
          'Intervalos con confianza por debajo del umbral emiten alertas sin corromper el esquema JSON; la alineación puede reejecutarse sin repetir la síntesis TTS.',
      },
      render: {
        stepLabel: 'Etapa 05',
        title: 'Renderizado Programático Determinista',
        shortName: 'Render en Remotion',
        runtimeLabel: 'Node.js / Chromium · Worker de Render',
        summary:
          'Consume manifiestos de escena en JSON, pistas WAV de MinIO y datos de alineación de WhisperX en Remotion para renderizar salidas H.264 reproducibles en 16:9 y 9:16.',
        rationale:
          'Los videos técnicos exigen tipografía de código legible, diagramas precisos y ritmo exacto por fotograma, aspectos donde los modelos generativos de video aún producen artefactos ilegibles. Tratar el video como función pura de props tipadas garantiza resultados reproducibles.',
        artifactDescription:
          'Genera artefactos MP4 en 1920x1080 (YouTube) y 1080x1920 (Shorts, Reels, TikTok, Facebook) junto con un hash determinista de escena.',
        failurePolicy:
          'La composición sin estado permite reintentos fragmentados y re-renders desde artefactos en MinIO sin volver a invocar etapas de LLM o TTS.',
      },
    },
  },
  decisions: {
    eyebrow: '02 · Decisiones de Arquitectura',
    heading: 'Por qué una topología híbrida entre nube e infraestructura local.',
    description:
      'Cada frontera en finnisimo-platform responde a una concesión explícita de ingeniería entre precisión de verificación, costo marginal de cómputo y determinismo visual.',
    problemLabel: 'Restricción',
    decisionLabel: 'Decisión de diseño',
    tradeoffLabel: 'Compromiso asumido',
    items: [
      {
        index: 'ADR-01',
        title: 'Separación entre generación y verificación',
        subtitle: 'Compuerta de auditoría entre modelos antes del cómputo multimedia',
        problem:
          'La redacción de guiones en una sola pasada con LLM introduce imprecisiones técnicas sutiles —complejidades erróneas, APIs imprecisas o cifras sin fuente— cuyo costo se multiplica al narrar y renderizar.',
        decision:
          'Desacoplar la síntesis (Tavily + gemini-3.5-flash-lite) de la verificación (mistral-medium-2604) mediante topics distintos en Kafka. Ningún trabajo de síntesis de voz se agenda hasta que el auditor publica un evento de aprobación.',
        tradeoff:
          'Añade un salto secuencial adicional de LLM y validación de esquemas, pero elimina inferencia GPU y renderizados en Chromium desperdiciados sobre guiones defectuosos.',
        components: ['Tavily', 'gemini-3.5-flash-lite', 'mistral-medium-2604', 'Apache Kafka'],
      },
      {
        index: 'ADR-02',
        title: 'Ajuste local de modelos de voz de pesos abiertos',
        subtitle: 'Propiedad sobre checkpoints bilingües frente a APIs cerradas de TTS',
        problem:
          'Las APIs comerciales de TTS facturan por carácter a escala, limitan el control acústico sobre alternancia técnica inglés/español y exponen la identidad del canal a deprecaciones abruptas de modelos.',
        decision:
          'Curar un corpus interno bilingüe indexado en transcripts.tsv y ajustar localmente F5-TTS, StyleTTS2 e IndexTTS-2.5-Pro sobre hardware CUDA dedicado.',
        tradeoff:
          'Exige curación inicial del dataset, limpieza de alineación y gestión local de memoria GPU, a cambio de costo marginal nulo en APIs de voz y reproducibilidad completa de checkpoints.',
        components: ['F5-TTS', 'StyleTTS2', 'IndexTTS-2.5-Pro', 'transcripts.tsv'],
      },
      {
        index: 'ADR-03',
        title: 'Renderizado determinista frente a video generativo',
        subtitle: 'Composiciones tipadas en React sincronizadas por WhisperX',
        problem:
          'Los generadores de video por difusión no logran renderizar código fuente legible, geometría consistente ni subtítulos multilingües exactos en relaciones de aspecto 16:9 y 9:16.',
        decision:
          'Alimentar composiciones de Remotion directamente desde manifiestos de escena auditados y marcas temporales en milisegundos de WhisperX almacenadas en MinIO. Cada fotograma se calcula de forma determinista con React y CSS.',
        tradeoff:
          'Acota la gramática visual a componentes y plantillas programadas explícitamente, a cambio de tipografía nítida, diferencias auditables en Git y sincronización audio-visual exacta.',
        components: ['WhisperX', 'Remotion', 'MinIO', 'TypeScript'],
      },
    ],
  },
  readiness: {
    eyebrow: '06 · Estado de Ingeniería y Hoja de Ruta',
    heading: 'Estado actual del sistema y próximos hitos técnicos.',
    statusColumnTitle: 'Estado operativo',
    milestonesColumnTitle: 'Siguientes hitos de ingeniería',
    statusItems: [
      {
        label: 'Prototipo híbrido extremo a extremo',
        state: 'OPERATIVO',
        detail:
          'Workers en Python conectados sobre Apache Kafka y MinIO operando localmente e integrados con APIs de modelos en nube.',
      },
      {
        label: 'Checkpoints bilingües de voz propios',
        state: 'ENTRENADOS',
        detail:
          'Checkpoints iniciales entrenados sobre corpus curados EN/ES en transcripts.tsv para F5-TTS, StyleTTS2 e IndexTTS-2.5-Pro.',
      },
      {
        label: 'Suite cuantitativa de latencia y MOS',
        state: '[BENCHMARK_PENDING]',
        detail:
          'Banco estandarizado de rendimiento por etapa, deriva de alineación por palabra y pruebas ciegas de escucha en desarrollo.',
      },
    ],
    milestones: [
      {
        phase: 'M1',
        title: 'Workers distribuidos de render en Remotion',
        detail:
          'Particionar líneas de tiempo 16:9 entre réplicas sin estado que consumen pistas inmutables y JSON de alineación desde MinIO.',
      },
      {
        phase: 'M2',
        title: 'Verificación automática de anclaje de citas',
        detail:
          'Vincular cada oración en audited-scripts/ a citas por desplazamiento de bytes dentro de los dossiers en raw-research/ con validación determinista de enlaces.',
      },
      {
        phase: 'M3',
        title: 'Videos técnicos con múltiples hablantes',
        detail:
          'Extender los esquemas de transcripts.tsv y las primitivas de Remotion para coordinar dos voces bilingües distintas en recorridos técnicos.',
      },
    ],
    linksHeading: 'SoftFinn · México',
    contactLabel: 'Consultas técnicas y comerciales',
    footerNote:
      'finnisimo-platform es desarrollado por SoftFinn en México. Motor comercial de video asistido por IA, API para desarrolladores e infraestructura propia de voz bilingüe.',
    architectureFooterLink: 'Especificación Técnica',
  },
  architecturePage: {
    eyebrow: 'Especificación del Sistema · /architecture',
    title: 'Topología Orientada a Eventos, Contratos y ADRs',
    lead: 'Referencia técnica interna de finnisimo-platform: topología de ejecución en 5 etapas, inspector interactivo de eventos Kafka, decisiones de arquitectura (ADR-01 a ADR-03), jerarquía de buckets en MinIO y matriz de modelos.',
    backToOverview: 'Volver al estudio de producto',
    flowLabel: 'Topología de ejecución de extremo a extremo',
    flowNote:
      'Cada frontera está desacoplada mediante un topic de Apache Kafka y una URI inmutable en MinIO.',
    backboneValue: 'Apache Kafka (orquestación) · MinIO S3 (artefactos inmutables)',
    topologyHeading: '03 · Topología de Topics en Apache Kafka',
    topologyIntro:
      'Cada etapa consume un contrato de evento inmutable, obtiene sus entradas estrictamente desde URIs de MinIO, persiste salidas versionadas y confirma el offset solo tras verificar la escritura del objeto.',
    kafkaTableHeaders: {
      topic: 'Topic',
      producerConsumer: 'Productor -> Consumidor',
      dlq: 'Topic Dead-Letter',
      retry: 'Política de reintentos',
      guarantee: 'Garantía de entrega',
    },
    kafkaTopics: [
      {
        topic: 'pipeline.topic.requested',
        producer: 'API Gateway / Planificador -> Worker de Investigación',
        dlqTopic: 'pipeline.research.dlq',
        retryPolicy: '3x backoff exponencial (5s, 20s, 60s)',
        guarantee: 'At-least-once · idempotente por job_id',
      },
      {
        topic: 'pipeline.research.completed',
        producer: 'Worker de Investigación -> Worker de Auditoría',
        dlqTopic: 'pipeline.audit.dlq',
        retryPolicy: '3x backoff en API 429/5xx',
        guarantee: 'At-least-once · verificación SHA-256 del dossier',
      },
      {
        topic: 'pipeline.audit.approved',
        producer: 'Worker de Auditoría -> Worker TTS Local',
        dlqTopic: 'pipeline.audio.dlq',
        retryPolicy: '2x reintento ante CUDA OOM / fallo de vocoder',
        guarantee: 'Condicionado · omitido si auditoría rechaza',
      },
      {
        topic: 'pipeline.audio.synthesized',
        producer: 'Worker TTS Local -> Worker WhisperX',
        dlqTopic: 'pipeline.alignment.dlq',
        retryPolicy: '2x reintento · semilla determinista',
        guarantee: 'At-least-once · pista PCM 24 kHz verificada',
      },
      {
        topic: 'pipeline.alignment.ready',
        producer: 'Worker WhisperX -> Worker Remotion',
        dlqTopic: 'pipeline.render.dlq',
        retryPolicy: '2x reintento por composición objetivo',
        guarantee: 'Clave de salida idempotente por aspecto e idioma',
      },
      {
        topic: 'pipeline.render.completed',
        producer: 'Worker Remotion -> Webhook / Distribución',
        dlqTopic: 'pipeline.publish.dlq',
        retryPolicy: 'Reejecución manual habilitada desde MinIO',
        guarantee: 'Evento terminal · URI MP4 inmutable',
      },
    ],
    storageHeading: '04 · Estructura de Buckets en MinIO',
    storageIntro:
      'MinIO actúa como plano único de artefactos compatible con S3. Los mensajes de Kafka transportan únicamente metadatos JSON ligeros y URIs de objetos —nunca binarios de audio o video— manteniendo estable el broker y permitiendo reejecución selectiva por etapa.',
    storageTableHeaders: {
      prefix: 'Prefijo de bucket',
      stage: 'Etapa productora',
      format: 'Formato de artefacto',
      retention: 'Mutabilidad',
      contents: 'Artefactos almacenados',
    },
    minioBuckets: [
      {
        prefix: 'raw-research/',
        stage: 'Etapa 01 · Investigación',
        contentType: 'application/json',
        immutability: 'Escritura única por job_id',
        description:
          'Capturas de búsqueda de Tavily, citas extraídas y borradores iniciales bilingües.',
      },
      {
        prefix: 'audited-scripts/',
        stage: 'Etapa 02 · Auditoría',
        contentType: 'application/json',
        immutability: 'Versionado por revision_id',
        description:
          'Guiones EN/ES verificados en JSON, veredictos por afirmación e informes de mistral-medium-2604.',
      },
      {
        prefix: 'audio-stems/',
        stage: 'Etapa 03 · Voz TTS',
        contentType: 'audio/wav (PCM 16-bit)',
        immutability: 'Escritura única por modelo+semilla',
        description:
          'Pistas de narración a 24 kHz normalizadas generadas por F5-TTS, StyleTTS2 o IndexTTS-2.5-Pro.',
      },
      {
        prefix: 'alignments/',
        stage: 'Etapa 04 · Alineación',
        contentType: 'application/json',
        immutability: 'Escritura única por hash de pista',
        description:
          'Marcas start_ms/end_ms por palabra de WhisperX, puntajes de confianza y disparadores visuales.',
      },
      {
        prefix: 'renders/',
        stage: 'Etapa 05 · Remotion',
        contentType: 'video/mp4 (H.264 / AAC)',
        immutability: 'Manifiesto direccionado por contenido',
        description:
          'Videos finales deterministas en 16:9 (1920x1080) y 9:16 (1080x1920) junto con hashes de escena.',
      },
    ],
    inventoryHeading: '05 · Matriz de Modelos y Entornos de Ejecución',
    inventoryIntro:
      'Inventario completo de modelos y motores que operan entre el plano de APIs en la nube y la infraestructura GPU local.',
    inventoryTableHeaders: {
      stage: 'Etapa',
      model: 'Modelo / Motor',
      runtime: 'Entorno de ejecución',
      responsibility: 'Responsabilidad',
      artifacts: 'Entradas -> Salidas',
    },
    modelInventory: [
      {
        component: '01 · Recuperación',
        modelId: 'Tavily Search API',
        runtime: 'API en Nube (HTTPS / Python)',
        role: 'Descubrimiento de fuentes primarias y extracción de fragmentos documentales.',
        artifactIO: 'Tema inicial -> raw-research/dossier.json',
      },
      {
        component: '01 · Síntesis',
        modelId: 'gemini-3.5-flash-lite',
        runtime: 'API en Nube (Google AI / Python)',
        role: 'Síntesis estructurada y generación de borradores bilingües EN/ES.',
        artifactIO: 'dossier.json -> draft.{en,es}.json',
      },
      {
        component: '02 · Auditoría Factual',
        modelId: 'mistral-medium-2604',
        runtime: 'API en Nube (Mistral / Python)',
        role: 'Verificación independiente de hechos, revisión de fórmulas y compuerta editorial.',
        artifactIO: 'draft.json + dossier -> audited-scripts/script.json',
      },
      {
        component: '03 · TTS Neuronal',
        modelId: 'F5-TTS / StyleTTS2 / IndexTTS-2.5-Pro',
        runtime: 'CUDA Local / PyTorch GPU',
        role: 'Locución bilingüe utilizando checkpoints propios ajustados localmente.',
        artifactIO: 'script.{en,es}.json -> audio-stems/*.wav',
      },
      {
        component: '04 · Alineación Forzada',
        modelId: 'WhisperX',
        runtime: 'CUDA Local / PyTorch GPU',
        role: 'Alineación forzada guiada por fonemas con fronteras por palabra en milisegundos.',
        artifactIO: 'Pista WAV + guion -> alignments/words.json',
      },
      {
        component: '05 · Render de Video',
        modelId: 'Remotion',
        runtime: 'Node.js Local / Chromium Headless / FFmpeg',
        role: 'Renderizado determinista React-a-MP4 para composiciones 16:9 y 9:16.',
        artifactIO: 'manifiesto + WAV + words.json -> renders/*.mp4',
      },
    ],
    observabilityHeading: 'Reejecución y Contención de Fallos',
    observabilityItems: [
      {
        title: 'Reejecución determinista por etapa',
        detail:
          'Dado que cada etapa lee exclusivamente URIs de MinIO referenciadas en eventos de Kafka, es posible reejecutar la alineación con WhisperX o el render en Remotion tras actualizar una plantilla visual sin volver a invocar APIs de LLM ni inferencia TTS.',
      },
      {
        title: 'Validación estricta de esquemas en fronteras',
        detail:
          'Los workers en Python validan los payloads de entrada y salida con Pydantic v2 antes de confirmar offsets en Kafka. Las respuestas malformadas de LLM nunca avanzan más allá de la Etapa 02.',
      },
      {
        title: 'Ganchos de instrumentación para benchmarks',
        detail:
          'Cada sobre de evento reserva campos monotónicos de tiempo y digests SHA-256 de artefactos para poblar métricas formales de latencia y costo en cuanto concluya la suite [BENCHMARK_PENDING].',
      },
    ],
  },
  researchPage: {
    eyebrow: 'Nota de Investigación de Ingeniería · /research',
    title: 'Ajuste Local de Voz Bilingüe y Alineación Determinista por Palabra',
    lead: 'Notas técnicas sobre la curación de datasets propios EN/ES, evaluación comparativa de F5-TTS, StyleTTS2 e IndexTTS-2.5-Pro en hardware CUDA local, y acoplamiento directo de marcas temporales de WhisperX hacia props de Remotion.',
    metadata: [
      { label: 'Organización', value: 'SoftFinn Ingeniería' },
      { label: 'Sistema', value: 'finnisimo-platform' },
      { label: 'Manifiesto de Dataset', value: 'transcripts.tsv' },
      { label: 'Estado de Evaluación', value: '[BENCHMARK_PENDING]' },
    ],
    tocLabel: 'Contenido',
    backToOverview: 'Volver al estudio de producto',
    comparisonHeading: 'Arquitecturas TTS Locales Evaluadas',
    comparisonIntro:
      'Se mantienen tres familias de modelos TTS de pesos abiertos dentro del worker local de síntesis CUDA para comparar calidad de narración, control prosódico y estabilidad bilingüe sobre los mismos guiones auditados.',
    comparisonHeaders: {
      model: 'Modelo',
      architecture: 'Mecanismo acústico',
      bilingual: 'Comportamiento EN/ES',
      latency: 'Perfil en GPU local',
      eval: 'Puntaje objetivo / MOS',
      role: 'Rol en el pipeline',
    },
    comparisonRows: [
      {
        model: 'F5-TTS',
        architecture: 'Flow matching sobre Diffusion Transformer (DiT)',
        bilingual:
          'Alta fidelidad tímbrica zero-shot; mejora con prompts de referencia específicos por idioma EN/ES.',
        latencyProfile: 'VRAM moderada; sensible al número de pasos NFE',
        benchmarkTag: '[BENCHMARK_PENDING]',
        primaryUse: 'Candidato principal para narración técnica natural de formato largo',
      },
      {
        model: 'StyleTTS2',
        architecture: 'Difusión de estilo + modelos adversarios SLM',
        bilingual:
          'Alta expresividad prosódica; requiere normalización cuidadosa de fonemas G2P en tecnicismos inglés/español.',
        latencyProfile: 'Inferencia rápida una vez cargados los checkpoints en CUDA',
        benchmarkTag: '[BENCHMARK_PENDING]',
        primaryUse: 'Control fino de ritmo y énfasis en segmentos técnicos estructurados',
      },
      {
        model: 'IndexTTS-2.5-Pro',
        architecture: 'Modelado autorregresivo de tokens de habla',
        bilingual:
          'Timbre de hablante consistente al mezclar vocabulario técnico (nombres de librerías en inglés dentro de prosa en español).',
        latencyProfile: 'Decodificación secuencial; loteo predecible en una sola GPU',
        benchmarkTag: '[BENCHMARK_PENDING]',
        primaryUse: 'Pruebas de consistencia bilingüe y piezas técnicas de formato corto',
      },
    ],
    sections: [
      {
        id: 'dataset-preparation',
        number: '01',
        heading: 'Curación del Dataset y Normalización en transcripts.tsv',
        paragraphs: [
          'Ajustar un narrador confiable depende más de la higiene de las transcripciones que del volumen bruto de horas de audio. Los guiones técnicos y documentales concentran tokens complejos —acrónimos (GPU, S3, H.264), identificadores camelCase, versiones (gemini-3.5-flash-lite) y pausas de puntuación— que degradan la alineación acústica si no se normalizan antes del entrenamiento.',
          'Cada segmento de entrenamiento se almacena como archivo WAV PCM mono a 24 kHz emparejado con una fila delimitada por tabuladores en transcripts.tsv. Los cortes pasan por recorte de silencio con margen determinista, normalización de sonoridad a -16 LUFS y filtrado de picos de recorte o resonancias de sala que desestabilizan los predictores de duración.',
        ],
        codeCaption: 'Estructura de ejemplo de transcripts.tsv empleada en corridas locales de fine-tuning',
        codeBlock: `utterance_id\tlocale\taudio_path\tnormalized_text\tduration_sec
sf_en_0041\ten\twavs/sf_en_0041.wav\tApache Kafka decouples research synthesis from downstream rendering.\t4.18
sf_es_0042\tes\twavs/sf_es_0042.wav\tApache Kafka desacopla la síntesis de investigación del renderizado posterior.\t4.62
sf_es_0043\tes\twavs/sf_es_0043.wav\tWhisperX genera marcas de tiempo por palabra con precisión de milisegundos.\t4.85`,
      },
      {
        id: 'bilingual-identity',
        number: '02',
        heading: 'Preservación de la Identidad Vocal Bilingüe EN/ES',
        paragraphs: [
          'Publicar la misma pieza explicativa o comercial en inglés y en español expone un modo de fallo habitual en síntesis multilingüe: la deriva del hablante. Incluso entrenados sobre la misma voz humana, los modelos suelen alterar el tono base, la velocidad de locución o la calidez espectral al cambiar de idioma.',
          'Para acotar la deriva vocal, finnisimo-platform equilibra la duración de muestras EN y ES durante el fine-tuning, aplica estadísticas compartidas de audio de referencia por checkpoint y preserva fonéticamente los identificadores técnicos sin traducirlos. Los guiones en español conservan términos canónicos como MinIO, WhisperX y Remotion para mantener rigor técnico.',
        ],
        bullets: [
          {
            label: 'Cobertura fonética equilibrada',
            detail:
              'Las particiones de entrenamiento balancean vocabulario técnico en inglés y español para que expresiones mixtas (por ejemplo, "bucket de MinIO" o "topic de Kafka") no provoquen saltos bruscos de acento.',
          },
          {
            label: 'Prompts de referencia inmutables',
            detail:
              'Los clips de referencia vocal se versionan junto a cada checkpoint en MinIO, garantizando condicionamiento tímbrico idéntico al re-sintetizar un segmento aislado.',
          },
          {
            label: 'Posprocesamiento determinista',
            detail:
              'Todas las pistas sintetizadas atraviesan la misma cadena de sonoridad y filtro pasa-altos en FFmpeg antes de ingresar a WhisperX.',
          },
        ],
      },
      {
        id: 'model-tradeoffs',
        number: '03',
        heading: 'Compromisos entre F5-TTS, StyleTTS2 e IndexTTS-2.5-Pro',
        paragraphs: [
          'Ninguna arquitectura TTS de pesos abiertos domina por completo todas las dimensiones de la narración. Los modelos flow-matching como F5-TTS preservan con limpieza la textura vocal con volúmenes moderados de datos de ajuste, mientras que StyleTTS2 ofrece mayor control sobre la cadencia por oración cuando su frontend G2P está calibrado para tokens técnicos bilingües.',
          'IndexTTS-2.5-Pro se evalúa en paralelo específicamente por su estabilidad en oraciones largas y alternancia de vocabulario técnico. Como la Etapa 03 consume un contrato uniforme de guion auditado y emite una pista WAV estándar a 24 kHz, alternar el motor activo requiere modificar únicamente una clave de configuración del worker, sin alterar la alineación ni el código de video.',
        ],
      },
      {
        id: 'whisperx-remotion',
        number: '04',
        heading: 'Acoplamiento de Marcas de WhisperX a Props de Remotion',
        paragraphs: [
          'Una vez persistida la pista en audio-stems/, la Etapa 04 ejecuta alineación forzada con WhisperX contra el texto exacto del guion auditado. En lugar de confiar en transcripción ASR libre —que suele corromper nombres de modelos o banderas de CLI— la alineación forzada restringe el decodificador de fonemas a las palabras conocidas y produce intervalos precisos en milisegundos.',
          'La Etapa 05 carga el archivo alignments/words.{locale}.json resultante directamente en las composiciones de Remotion. Cada palabra se traduce a un índice entero exacto de fotograma mediante Math.round((start_ms / 1000) * fps), logrando que bloques de código, resaltados de diagramas y subtítulos avancen sincronizados tanto en 16:9 como en 9:16.',
        ],
        codeCaption: 'Intervalos por palabra de WhisperX consumidos como props tipadas en Remotion',
        codeBlock: `{
  "job_id": "job_2026_12_15_kv_cache_quant",
  "fps": 30,
  "words": [
    { "word": "mistral-medium-2604", "start_ms": 1140, "end_ms": 2380, "frame_start": 34, "frame_end": 71 },
    { "word": "verifica",            "start_ms": 2410, "end_ms": 2910, "frame_start": 72, "frame_end": 87 },
    { "word": "cada",                "start_ms": 2940, "end_ms": 3210, "frame_start": 88, "frame_end": 96 },
    { "word": "afirmación",          "start_ms": 3240, "end_ms": 3810, "frame_start": 97, "frame_end": 114 }
  ],
  "scene_triggers": [
    { "cue_id": "audit_gate_highlight", "trigger_word_index": 0, "frame": 34 }
  ]
}`,
      },
    ],
  },
}
