/**
 * Datos del portafolio de Valentina.
 *
 * Para agregar un nuevo VIDEO:
 * - Guarda su portada (y entrada si aplica) en `img/`.
 * - Agrega un objeto nuevo al arreglo `videos`.
 * - Usa `instagramUrl` si se abre en Instagram, y/o `videoSrc` si tiene archivo local.
 *
 * Para agregar imágenes a la sección Community Manager (Chocolatería):
 * - Agrega un objeto al arreglo `chocolates.images`.
 *
 * Para agregar imágenes a la Galería general:
 * - Agrega un objeto al arreglo `images`.
 */

window.PORTFOLIO_DATA = {
  videos: [
    {
      id: "poker",
      number: "CLIP 01",
      category: "destacado",
      categoryLabel: "Destacado",
      tone: "warm",
      tag: "CONCEPT ART CINEMATOGRÁFICO",
      title: "The Magician's Deck",
      summary: "Una foto real convertida en una escena cinematográfica de ilusionismo moderno.",
      aspect: "9/16",
      duration: "00:04",
      poster: "img/magician-out.jpg",
      posterAlt: "The Magician's Deck — resultado",
      inputImage: "img/magician-in.jpg",
      inputLabel: "Foto original",
      outputLabel: "Resultado",
      instagramUrl: "https://www.instagram.com/p/DdXEbbIR_Hf/",
      tools: ["Nano Banana Pro", "Google Flow", "CapCut"],
      specs: [
        { label: "Tipo", value: "Imagen a video" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Duración", value: "00:04" },
        { label: "Herramientas", value: "Nano Banana Pro · Google Flow · CapCut" }
      ],
      challengeTitle: "El reto",
      challenge: "Conservar la identidad y los elementos icónicos del sujeto —estampado, accesorios y postura— mientras se rediseña por completo el entorno que lo rodea.",
      steps: [
        {
          tool: "Nano Banana Pro",
          what: "Rediseño iterativo del entorno a partir de la foto original: texturas reflectantes e iluminación dramática, sin alterar al sujeto."
        },
        {
          tool: "Google Flow",
          what: "Paso de imagen a video con una coreografía dinámica de cartas en primer plano."
        },
        {
          tool: "CapCut",
          what: "Montaje y acabado final del clip."
        }
      ]
    },
    {
      id: "torre",
      number: "CLIP 02",
      category: "destacado",
      categoryLabel: "Destacado",
      tone: "cool",
      tag: "ARCHVIZ · SIMULACIÓN Y VFX",
      title: "Evolución Urbana",
      summary: "Timelapse arquitectónico de la Gran Torre Costanera: el proceso constructivo recreado entre dos estados exactos, con el mismo punto de fuga y encuadre.",
      aspect: "9/16",
      duration: null,
      poster: "img/torre-out.jpg",
      posterAlt: "Evolución Urbana — keyframe 02, torre terminada",
      inputImage: "img/torre-in.jpg",
      inputLabel: "Keyframe 01 — obra gruesa",
      outputLabel: "Keyframe 02 — torre terminada",
      instagramUrl: "https://www.instagram.com/p/DdXCBuhxr_d/",
      tools: ["Nano Banana Pro / ChatGPT", "Google Flow", "CapCut"],
      specs: [
        { label: "Tipo", value: "Timelapse por interpolación" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Uso", value: "Documental · viral · real estate" },
        { label: "Herramientas", value: "Nano Banana Pro / ChatGPT · Google Flow · CapCut" }
      ],
      challengeTitle: "El reto",
      challenge: "Interpolar entre dos momentos de la obra manteniendo exactamente el mismo encuadre, para que la construcción se lea como un timelapse real. Es un formato con demanda muy alta en contenido documental, viral y del sector real estate.",
      steps: [
        {
          tool: "Nano Banana Pro / ChatGPT",
          what: "Genera los dos keyframes estructurales: la obra gruesa con estructura de hormigón y el rascacielos terminado con muro cortina de vidrio."
        },
        {
          tool: "Google Flow",
          what: "Interpola entre ambos: revestimiento progresivo de la fachada, avance de las fases constructivas y nubes en movimiento."
        },
        {
          tool: "CapCut",
          what: "Efecto de sonido estructural de impacto y sincronización de velocidad."
        }
      ]
    },
    {
      id: "cartera",
      number: "CLIP 03",
      category: "destacado",
      categoryLabel: "Destacado",
      tone: "warm",
      tag: "E-COMMERCE · CONSISTENCIA DE PRODUCTO",
      title: "Artesanía Viva",
      summary: "Spot completo creado a partir de una sola foto del producto: una cartera de cuero con panel de mosaico artesanal.",
      aspect: "9/16",
      duration: null,
      poster: "img/cartera-out.jpg",
      posterAlt: "Artesanía Viva — resultado",
      inputImage: "img/cartera-in.jpg",
      inputLabel: "Foto de referencia",
      outputLabel: "Resultado",
      instagramUrl: "https://www.instagram.com/p/DdXDE--xxjQ/",
      tools: ["Nano Banana Pro / ChatGPT", "Google Flow", "CapCut"],
      specs: [
        { label: "Tipo", value: "Spot de producto" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Herramientas", value: "Nano Banana Pro / ChatGPT · Google Flow · CapCut" }
      ],
      challengeTitle: "El reto",
      challenge: "No se trata de generar planos bonitos, sino de que el patrón cerámico, la textura del cuero y el broche metálico se mantengan idénticos en cada plano: macro, taller y modelo en movimiento.",
      steps: [
        {
          tool: "Nano Banana Pro / ChatGPT",
          what: "Desglosa el producto en piezas: máquina de coser, macro de herrajes y fotos de estudio."
        },
        {
          tool: "Google Flow",
          what: "Anima la costura, el ensamble y el plano de pasarela urbana."
        },
        {
          tool: "CapCut",
          what: "Montaje rítmico con foley mecánico y color cálido."
        }
      ],
      extraTitle: "Narrativa",
      extraText: "Del proceso artesanal —materiales, costura, detalle— al producto terminado y su uso en la calle. El hilo de la máquina, el balanceo de la borla y el broche se mueven sin deformar la geometría del bolso."
    },
    {
      id: "akaham",
      number: "CLIP 04",
      category: "personal",
      categoryLabel: "Personal",
      tone: "muted",
      tag: "WORLDBUILDING",
      title: "Mundo Akaham",
      summary: "Desierto postapocalíptico con nave varada, mercados polvorientos y una viajera enmascarada junto a su coneja con arnés táctico.",
      aspect: "9/16",
      duration: "00:16",
      poster: "img/akaham-out.jpg",
      posterAlt: "Mundo Akaham",
      instagramUrl: "https://www.instagram.com/p/Dcm73lBRdTa/",
      tools: ["Google Flow"],
      specs: [
        { label: "Estado", value: "En desarrollo" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Duración", value: "00:16" },
        { label: "Herramienta", value: "Google Flow" }
      ],
      challengeTitle: "Qué es",
      challenge: "Un mundo propio que construyo por gusto: un desierto postapocalíptico con las ruinas de una nave colosal varada entre las dunas, mercados polvorientos y una viajera enmascarada que carga a una coneja con arnés táctico como compañera.",
      extraTitle: "Objetivo",
      extraText: "Practicar la consistencia de personaje y de mundo entre tomas."
    },
    {
      id: "termales",
      number: "CLIP 05",
      category: "personal",
      categoryLabel: "Personal",
      tone: "muted",
      tag: "ESTUDIO DE LUZ Y AGUA",
      title: "Aguas termales",
      summary: "Rostro flotando en piscina termal a contraluz del amanecer, con niebla y reflejos en el agua. Realismo puro, sin narrativa.",
      aspect: "9/16",
      duration: "00:08",
      poster: "img/termales-out.jpg",
      posterAlt: "Estudio — Aguas termales",
      instagramUrl: "https://www.instagram.com/p/DdXCN1Cx9dW/",
      tools: ["Google Flow"],
      specs: [
        { label: "Estado", value: "Terminado" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Duración", value: "00:08" },
        { label: "Herramienta", value: "Google Flow" }
      ],
      challengeTitle: "Qué es",
      challenge: "Un rostro flotando en una piscina termal a contraluz del amanecer, con niebla y reflejos en el agua. Realismo puro, sin narrativa.",
      extraTitle: "Objetivo",
      extraText: "Ver cómo el modelo resuelve piel mojada, vapor y luz rasante sobre agua en movimiento."
    },
    {
      id: "pasarela",
      number: "CLIP 06",
      category: "personal",
      categoryLabel: "Personal",
      tone: "muted",
      tag: "MODA CON IA",
      title: "Pasarela B/N",
      summary: "Desfile de moda en blanco y negro con iluminación de alto contraste, generado y animado desde cero.",
      aspect: "9/16",
      duration: null,
      poster: "img/pasarela.jpg",
      posterAlt: "Pasarela B/N — modelo en pasarela con cartera, en blanco y negro",
      instagramUrl: "https://www.instagram.com/p/DeKBUuHRebQ/",
      tools: ["Magnific IA", "Flux 2 Pro", "Kling 2.5"],
      specs: [
        { label: "Estado", value: "Terminado" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Herramientas", value: "Magnific IA · Flux 2 Pro · Kling 2.5" }
      ],
      challengeTitle: "Qué es",
      challenge: "Un desfile de moda en blanco y negro: una modelo recorre la pasarela con una cartera, bajo una iluminación de alto contraste.",
      extraTitle: "Proceso",
      extraText: "Imagen creada con Flux 2 Pro dentro de Magnific IA y animada con Kling 2.5. Solo una idea y ganas de experimentar."
    },
    {
      id: "aimara",
      number: "CLIP 07",
      category: "personal",
      categoryLabel: "Personal",
      tone: "cool",
      tag: "RETRATO CULTURAL · DIRECCIÓN IA",
      title: "Altiplano Aimara",
      summary: "Retrato vertical en el altiplano andino: vestimenta tradicional, texturas textiles y movimiento natural del rebaño en neblina.",
      aspect: "9/16",
      duration: "00:18",
      poster: "img/aimara-poster.jpg",
      posterAlt: "Mujer andina sosteniendo un cordero en paisaje altiplánico",
      videoSrc: "AimaraF.mp4",
      tools: ["Dirección IA", "Montaje"],
      specs: [
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Duración", value: "00:18" },
        { label: "Resolución", value: "1080 × 1920" }
      ],
      challengeTitle: "Qué es",
      challenge: "Pieza de narrativa visual centrada en retrato altiplánico: tejidos tradicionales, collares, textura orgánica del cordero y atmósfera neblinosa de montaña.",
      extraTitle: "Enfoque",
      extraText: "Mantener naturalidad expresiva en primer plano, detalle textil del aguayo y continuidad atmosférica en el plano de fondo."
    },
    {
      id: "asia-neon",
      number: "CLIP 08",
      category: "personal",
      categoryLabel: "Personal",
      tone: "cool",
      tag: "MODA URBANA · IMAGEN A VIDEO",
      title: "Callejón Neón",
      summary: "De un retrato editorial estático bajo lluvia nocturna a una caminata cinematográfica por un callejón iluminado con letreros de neón.",
      aspect: "9/16",
      duration: "00:21",
      poster: "img/asia-poster.jpg",
      posterAlt: "Modelo caminando por callejón nocturno lluvioso con neón",
      inputImage: "img/asia-still.jpg",
      inputLabel: "Imagen base",
      outputLabel: "Secuencia animada",
      videoSrc: "AsiaF.mp4",
      tools: ["Imagen a video", "Dirección IA"],
      specs: [
        { label: "Tipo", value: "Imagen a video" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Duración", value: "00:21" },
        { label: "Resolución", value: "1080 × 1920" }
      ],
      challengeTitle: "El reto",
      challenge: "Trasladar una escena fija de estudio callejero hacia una caminata fluida sin perder los bordados del vestuario, los reflejos del pavimento mojado ni la lectura de los neones.",
      extraTitle: "Resultado",
      extraText: "Transición coherente desde la pose inicial apoyada en el muro de ladrillo hacia el desplazamiento continuo por el callejón."
    },
    {
      id: "choco-cajas-reel",
      number: "CLIP 09",
      category: "cm",
      categoryLabel: "Chocolates Yamile",
      tone: "warm",
      tag: "CHOCOLATES YAMILE · MICRO-ANIMACIÓN",
      title: "Cajas en Suspensión",
      summary: "Movimiento sutil de cajas navideñas de chocolate suspendidas por cintas rojas, manteniendo intacto el packaging real del cliente.",
      aspect: "9/16",
      duration: "00:06",
      poster: "img/choco-cajas-vid.jpg",
      posterAlt: "Cajas de chocolate suspendidas con cintas rojas",
      inputImage: "img/choco-cajas.jpg",
      inputLabel: "Imagen publicitaria",
      outputLabel: "Reel animado",
      videoSrc: "Crear_movimientos_sutiles_por_vi…_8300406f_1080p.mp4",
      tools: ["Magnific AI", "Google Flow", "CapCut"],
      specs: [
        { label: "Marca / Área", value: "Chocolates Yamile · Community Manager" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Duración", value: "00:06" }
      ],
      challengeTitle: "El reto",
      challenge: "Dar vida a una pieza gráfica de campaña navideña mediante un balanceo sutil de las cajas y las sombras proyectadas, sin deformar el logo ni los detalles de la caja.",
      extraTitle: "Uso en redes",
      extraText: "Formato breve pensado para historias y reels de producto de alto impacto visual."
    },
    {
      id: "choco-arbol-reel",
      number: "CLIP 10",
      category: "cm",
      categoryLabel: "Chocolates Yamile",
      tone: "warm",
      tag: "CHOCOLATES YAMILE · INTERACCIÓN",
      title: "Árbol de Chocolates",
      summary: "Animación cenital de campaña navideña donde una mano retira uno de los chocolates artesanales del árbol formado con cinta roja.",
      aspect: "9/16",
      duration: "00:04",
      poster: "img/choco-mano-vid.jpg",
      posterAlt: "Mano tomando un chocolate del árbol navideño",
      inputImage: "img/choco-arbol.jpg",
      inputLabel: "Composición cenital",
      outputLabel: "Reel animado",
      videoSrc: "Hand_taking_out_chocolate_2eac84bc_1080p.mp4",
      tools: ["Magnific AI", "Google Flow", "CapCut"],
      specs: [
        { label: "Marca / Área", value: "Chocolates Yamile · Community Manager" },
        { label: "Formato", value: "Vertical 9:16" },
        { label: "Duración", value: "00:04" }
      ],
      challengeTitle: "El reto",
      challenge: "Integrar la interacción natural de una mano entrando al cuadro y tomando una pieza sin alterar la disposición del resto de los bombones ni el trazo de la cinta.",
      extraTitle: "Uso en redes",
      extraText: "Pieza corta de antojo y producto diseñada para retener atención en los primeros segundos del feed."
    }
  ],

  chocolates: {
    images: [
      {
        id: "cm-cajas",
        tag: "CAMPAÑA NAVIDAD · 01",
        title: "Cajas en suspensión",
        src: "img/choco-cajas.jpg",
        alt: "Cuatro cajas de chocolates con lazo rojo suspendidas por cintas sobre fondo crema",
        aspect: "4/5",
        tools: "Dirección de Arte IA · Packaging real",
        note: "Pieza de estudio minimalista con iluminación dura y sombras alargadas, respetando exactamente el diseño y ventana de la caja original."
      },
      {
        id: "cm-arbol",
        tag: "CAMPAÑA NAVIDAD · 02",
        title: "Árbol de chocolates",
        src: "img/choco-arbol.jpg",
        alt: "Árbol navideño armado con cinta roja y variedad de chocolates artesanales sobre fondo verde",
        aspect: "4/5",
        tools: "Dirección de Arte IA · Composición cenital",
        note: "Plano cenital pensado para destacar la variedad de bombones y pecanas bañadas en chocolate formando un pino con cinta roja."
      },
      {
        id: "cm-grinch",
        tag: "CAMPAÑA NAVIDAD · 03",
        title: "El robo del Grinch",
        src: "img/choco-grinch.jpg",
        alt: "Mano del Grinch pescando con anzuelo una caja de chocolates navideña bajo la nieve",
        aspect: "9/16",
        tools: "Fotomontaje · Integración de producto",
        note: "Concepto lúdico de temporada para redes sociales: el Grinch intentando llevarse la caja de regalo con anzuelo."
      },
      {
        id: "cm-santa",
        tag: "CAMPAÑA NAVIDAD · 04",
        title: "Entrega de Santa",
        src: "img/choco-santa.jpg",
        alt: "Santa Claus saliendo a través de papel rojo rasgado ofreciendo una caja de chocolates",
        aspect: "4/5",
        tools: "Dirección de Arte IA · Integración de packaging",
        note: "Escena de alto impacto para feed e historias: Santa atravesando papel rojo mientras entrega la caja en primer plano."
      }
    ],
    reelIds: ["choco-cajas-reel", "choco-arbol-reel"]
  },

  images: [
    {
      id: "img-asia-still",
      tag: "STILL EDITORIAL · NEÓN",
      title: "Callejón bajo la lluvia",
      src: "img/asia-still.jpg",
      alt: "Modelo apoyada en muro de ladrillo en callejón nocturno lluvioso con letreros de neón",
      aspect: "9/16",
      tools: "Dirección de Arte IA · Imagen base para Clip 08",
      note: "Fotograma base de estética nocturna urbana utilizado posteriormente como punto de partida para animar la secuencia Callejón Neón."
    },
    {
      id: "img-torre-keyframe",
      tag: "KEYFRAME · ARCHVIZ",
      title: "Obra gruesa — Torre Costanera",
      src: "img/torre-in.jpg",
      alt: "Keyframe estructural de la Gran Torre Costanera en obra gruesa",
      aspect: "9/16",
      tools: "Nano Banana Pro · ChatGPT",
      note: "Keyframe estructural base generado manteniendo perspectiva y punto de fuga para la interpolación de Evolución Urbana."
    },
    {
      id: "img-akaham-still",
      tag: "WORLDBUILDING · STILL",
      title: "Dunas de Akaham",
      src: "img/akaham-out.jpg",
      alt: "Concept still del desierto postapocalíptico de Mundo Akaham",
      aspect: "9/16",
      tools: "Nano Banana Pro · Google Flow",
      note: "Exploración de dirección de arte, vestuario y atmósfera polvorienta para mantener consistencia visual entre planos."
    }
  ]
};
