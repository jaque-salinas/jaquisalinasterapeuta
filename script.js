/* Jaqui Salinas Terapeuta — aparición suave y cálida al hacer scroll (reveal) */
(function () {
  'use strict';
  var SELECTOR = '.hero-content, .about-inner, .section-title, .section-subtitle, .service-card, .quote-item, .sidebar-card';
  var targets = document.querySelectorAll(SELECTOR);
  if (!targets.length) return;
  if (!('IntersectionObserver' in window)) return; /* sin soporte, todo queda visible */
  /* Escalona ligeramente las tarjetas y las citas para una aparición cálida */
  document.querySelectorAll('.service-card').forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 70 + 'ms';
  });
  document.querySelectorAll('.quote-item').forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 50 + 'ms';
  });
  targets.forEach(function (el) { el.classList.add('reveal'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
        /* Tras aparecer, retira .reveal y el retardo: el hover vuelve a su
           transición propia (0.25s) y no se siente lento */
        setTimeout(function () {
          entry.target.classList.remove('reveal');
          entry.target.style.transitionDelay = '';
        }, 800);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();

/* ===== SELECTOR DE IDIOMA ES · EN · DE · PT · ZH (sin backend) ===== */
(function () {
  'use strict';
  var I18N = {
  "es": {
    "pageTitle": "Jaqui Salinas Terapeuta | Psicología & Desarrollo Personal",
    "logo.sub": "Terapeuta · Psicología & Crecimiento",
    "nav.services": "Servicios", "nav.about": "Sobre mí", "nav.inspiration": "Inspiración", "nav.contact": "Contacto",
    "hero.title": "Tu camino hacia el bienestar emocional y el crecimiento personal",
    "hero.tagline": "Acompañamiento profesional en terapias individuales, de pareja, familiares y desarrollo de tu mejor versión.",
    "hero.text": "En un espacio seguro y confidencial, trabajo contigo para sanar, crecer y construir relaciones más sanas y auténticas. Desde la psicología hasta el desarrollo personal y la mejora de marca personal, cada proceso se adapta a ti.",
    "hero.ctaContact": "Ver contacto", "hero.ctaServices": "Ver servicios",
    "hero.badge": "Sanar es un acto de poder.",
    "photo.quote": "“Una mujer que se conoce no se pierde: se encuentra a sí misma.”",
    "about.title": "Hola, soy Jaqui Salinas",
    "about.p1": "Psicóloga y terapeuta dedicada a acompañar a personas y parejas en su proceso de autoconocimiento, sanación emocional y construcción de vínculos más profundos y sanos.",
    "about.p2": "Mi enfoque combina herramientas de la psicología clínica, el desarrollo personal y la terapia sistémica para ayudarte a encontrarte contigo mismo/a y, desde ahí, mejorar tus relaciones y tu proyecto de vida.",
    "services.title": "Servicios",
    "services.subtitle": "Espacios de acompañamiento diseñados para cada necesidad",
    "svc1.t": "Terapias Psicológicas",
    "svc1.d": "Procesos terapéuticos individuales orientados a la comprensión de tus emociones, patrones y desafíos actuales. Un espacio seguro para sanar y crecer.",
    "svc2.t": "Desarrollo Personal",
    "svc2.d": "Herramientas prácticas y acompañamiento para potenciar tu autoconocimiento, autoestima, resiliencia y capacidad de vivir con mayor plenitud y sentido.",
    "svc3.t": "Mejora de Marca Personal",
    "svc3.d": "Trabajamos tu autenticidad, presencia y narrativa personal para que proyectes con coherencia quién eres, tanto en tu vida como en tu entorno profesional.",
    "svc4.t": "Terapia Familiar",
    "svc4.d": "Espacio para mejorar la comunicación, resolver conflictos y fortalecer los vínculos familiares desde una mirada sistémica y respetuosa.",
    "svc5.t": "Terapia de Parejas",
    "svc5.d": "Acompañamiento para reconectar, mejorar la comunicación, sanar heridas y construir una relación más consciente, segura y amorosa.",
    "svc6.t": "Encontrarse a Uno Mismo",
    "svc6.d": "Procesos de introspección y autoconocimiento profundo para reconectar con tu esencia, valores y propósito de vida.",
    "side.title": "Inspiración & Reflexión",
    "q1.topic": "Amor propio", "q1.text": "«Amarse a uno mismo es el comienzo de un romance para toda la vida.»",
    "q2.topic": "Parejas", "q2.text": "«La condición principal para el logro del amor es la superación del propio narcisismo.»",
    "q3.topic": "Encontrarse", "q3.text": "«Quien “no encaja en el mundo”, está siempre cerca de encontrarse a sí mismo.»",
    "q4.topic": "Superación", "q4.text": "«Si crees que puedes o que no puedes, en ambos casos tienes razón.»",
    "q5.topic": "Parejas", "q5.text": "«El amor inmaduro dice: “te quiero porque te necesito”. El amor maduro dice: “te necesito porque te quiero”.»",
    "q6.topic": "Autoestima", "q6.text": "«Nadie puede hacerte sentir inferior sin tu consentimiento.»",
    "q7.topic": "Amor propio", "q7.text": "«Tú, tanto como cualquier otra persona en el universo entero, mereces tu amor y afecto.»",
    "q8.topic": "Relaciones", "q8.text": "«Cuando dos personalidades se encuentran es como mezclar dos sustancias químicas: si hay reacción, ambas se transforman.»",
    "q9.topic": "Superación", "q9.text": "«El éxito es ir de fracaso en fracaso sin perder el entusiasmo.»",
    "q10.topic": "Encontrarse", "q10.text": "«Lo más aterrador es aceptarse a uno mismo por completo.»",
    "q11.topic": "Parejas", "q11.text": "«No llegamos a amar encontrando a una persona perfecta, sino aprendiendo a ver perfectamente a una persona imperfecta.»",
    "q12.topic": "Crecimiento", "q12.text": "«Y llegó el día en que el riesgo de permanecer dentro del capullo era más doloroso que el riesgo de florecer.»",
    "foot.about": "Acompañamiento profesional en psicología, desarrollo personal, terapia familiar y de parejas. Un espacio seguro para tu bienestar emocional.",
    "foot.contact": "Contacto", "foot.office": "Oficina:",
    "foot.wa": "💬 Contactar por WhatsApp",
    "foot.follow": "Sígueme",
    "foot.bottom": "© 2025 Jaqui Salinas Terapeuta · Todos los derechos reservados · Hecho con 💙"
  },
  "en": {
    "pageTitle": "Jaqui Salinas Terapeuta | Psychology & Personal Development",
    "logo.sub": "Terapeuta · Psychology & Growth",
    "nav.services": "Services", "nav.about": "About me", "nav.inspiration": "Inspiration", "nav.contact": "Contact",
    "hero.title": "Your path to emotional well-being and personal growth",
    "hero.tagline": "Professional support in individual, couples and family therapy, and in developing your best self.",
    "hero.text": "In a safe, confidential space, I work with you to heal, grow and build healthier, more authentic relationships. From psychology to personal development and personal brand growth, every process adapts to you.",
    "hero.ctaContact": "See contact", "hero.ctaServices": "See services",
    "hero.badge": "Healing is an act of power.",
    "photo.quote": "“A woman who knows herself does not get lost: she finds herself.”",
    "about.title": "Hi, I'm Jaqui Salinas",
    "about.p1": "Psychologist and therapist dedicated to supporting individuals and couples in their journey of self-discovery, emotional healing and building deeper, healthier bonds.",
    "about.p2": "My approach combines tools from clinical psychology, personal development and systemic therapy to help you meet yourself and, from there, improve your relationships and your life project.",
    "services.title": "Services",
    "services.subtitle": "Support spaces designed for every need",
    "svc1.t": "Psychological Therapy",
    "svc1.d": "Individual therapeutic processes focused on understanding your emotions, patterns and current challenges. A safe space to heal and grow.",
    "svc2.t": "Personal Development",
    "svc2.d": "Practical tools and guidance to strengthen your self-knowledge, self-esteem, resilience and ability to live with greater fullness and meaning.",
    "svc3.t": "Personal Brand Growth",
    "svc3.d": "We work on your authenticity, presence and personal narrative so you project who you are with coherence, in your life and in your professional environment.",
    "svc4.t": "Family Therapy",
    "svc4.d": "A space to improve communication, resolve conflicts and strengthen family bonds from a systemic, respectful perspective.",
    "svc5.t": "Couples Therapy",
    "svc5.d": "Support to reconnect, improve communication, heal wounds and build a more conscious, secure and loving relationship.",
    "svc6.t": "Finding Yourself",
    "svc6.d": "Processes of introspection and deep self-knowledge to reconnect with your essence, values and life purpose.",
    "side.title": "Inspiration & Reflection",
    "q1.topic": "Self-love", "q1.text": "“To love oneself is the beginning of a lifelong romance.”",
    "q2.topic": "Couples", "q2.text": "“The main condition for the achievement of love is the overcoming of one's narcissism.”",
    "q3.topic": "Finding yourself", "q3.text": "“Whoever does not fit into the world is always close to finding himself.”",
    "q4.topic": "Self-improvement", "q4.text": "“Whether you think you can or you think you can't, you're right.”",
    "q5.topic": "Couples", "q5.text": "“Immature love says: 'I love you because I need you.' Mature love says: 'I need you because I love you.'”",
    "q6.topic": "Self-esteem", "q6.text": "“No one can make you feel inferior without your consent.”",
    "q7.topic": "Self-love", "q7.text": "“You, yourself, as much as anybody in the entire universe, deserve your love and affection.”",
    "q8.topic": "Relationships", "q8.text": "“The meeting of two personalities is like the contact of two chemical substances: if there is any reaction, both are transformed.”",
    "q9.topic": "Self-improvement", "q9.text": "“Success is going from failure to failure without losing your enthusiasm.”",
    "q10.topic": "Finding yourself", "q10.text": "“The most terrifying thing is to accept oneself completely.”",
    "q11.topic": "Couples", "q11.text": "“We come to love not by finding a perfect person, but by learning to see an imperfect person perfectly.”",
    "q12.topic": "Growth", "q12.text": "“And the day came when the risk to remain tight in a bud was more painful than the risk it took to blossom.”",
    "foot.about": "Professional support in psychology, personal development, family and couples therapy. A safe space for your emotional well-being.",
    "foot.contact": "Contact", "foot.office": "Office:",
    "foot.wa": "💬 Contact via WhatsApp",
    "foot.follow": "Follow me",
    "foot.bottom": "© 2025 Jaqui Salinas Terapeuta · All rights reserved · Made with 💙"
  },
  "de": {
    "pageTitle": "Jaqui Salinas Terapeuta | Psychologie & Persönliche Entwicklung",
    "logo.sub": "Terapeuta · Psychologie & Wachstum",
    "nav.services": "Leistungen", "nav.about": "Über mich", "nav.inspiration": "Inspiration", "nav.contact": "Kontakt",
    "hero.title": "Ihr Weg zu emotionalem Wohlbefinden und persönlichem Wachstum",
    "hero.tagline": "Professionelle Begleitung in Einzel-, Paar- und Familientherapie und bei der Entwicklung Ihrer besten Version.",
    "hero.text": "In einem sicheren und vertraulichen Raum arbeite ich mit Ihnen daran, zu heilen, zu wachsen und gesündere, authentischere Beziehungen aufzubauen. Von der Psychologie über die persönliche Entwicklung bis zur Stärkung Ihrer persönlichen Marke passt sich jeder Prozess Ihnen an.",
    "hero.ctaContact": "Kontakt ansehen", "hero.ctaServices": "Leistungen ansehen",
    "hero.badge": "Heilen ist ein Akt der Stärke.",
    "photo.quote": "„Eine Frau, die sich selbst kennt, verliert sich nicht: Sie findet sich selbst.“",
    "about.title": "Hallo, ich bin Jaqui Salinas",
    "about.p1": "Psychologin und Therapeutin, die Menschen und Paare auf ihrem Weg der Selbsterkenntnis, der emotionalen Heilung und des Aufbaus tieferer, gesünderer Bindungen begleitet.",
    "about.p2": "Mein Ansatz verbindet Werkzeuge der klinischen Psychologie, der Persönlichkeitsentwicklung und der systemischen Therapie, um Ihnen zu helfen, sich selbst zu begegnen und von dort aus Ihre Beziehungen und Ihr Lebensprojekt zu verbessern.",
    "services.title": "Leistungen",
    "services.subtitle": "Begleitungsräume für jedes Bedürfnis",
    "svc1.t": "Psychologische Therapie",
    "svc1.d": "Individuelle therapeutische Prozesse, die darauf ausgerichtet sind, Ihre Emotionen, Muster und aktuellen Herausforderungen zu verstehen. Ein sicherer Raum zum Heilen und Wachsen.",
    "svc2.t": "Persönliche Entwicklung",
    "svc2.d": "Praktische Werkzeuge und Begleitung, um Ihre Selbsterkenntnis, Ihr Selbstwertgefühl, Ihre Resilienz und Ihre Fähigkeit, erfüllter und sinnvoller zu leben, zu stärken.",
    "svc3.t": "Stärkung der persönlichen Marke",
    "svc3.d": "Wir arbeiten an Ihrer Authentizität, Präsenz und persönlichen Erzählung, damit Sie kohärent zeigen, wer Sie sind – in Ihrem Leben und in Ihrem beruflichen Umfeld.",
    "svc4.t": "Familientherapie",
    "svc4.d": "Ein Raum, um die Kommunikation zu verbessern, Konflikte zu lösen und familiäre Bindungen aus einer systemischen und respektvollen Sicht zu stärken.",
    "svc5.t": "Paartherapie",
    "svc5.d": "Begleitung, um wieder zueinanderzufinden, die Kommunikation zu verbessern, Wunden zu heilen und eine bewusstere, sicherere und liebevollere Beziehung aufzubauen.",
    "svc6.t": "Sich selbst finden",
    "svc6.d": "Prozesse der Introspektion und tiefen Selbsterkenntnis, um sich wieder mit dem eigenen Wesen, den Werten und dem Lebenszweck zu verbinden.",
    "side.title": "Inspiration & Reflexion",
    "q1.topic": "Selbstliebe", "q1.text": "„Sich selbst zu lieben ist der Beginn einer lebenslangen Romanze.“",
    "q2.topic": "Paare", "q2.text": "„Die Hauptvoraussetzung für das Gelingen der Liebe ist die Überwindung des eigenen Narzissmus.“",
    "q3.topic": "Sich finden", "q3.text": "„Wer nicht in die Welt passt, der ist immer nahe daran, sich selbst zu finden.“",
    "q4.topic": "Selbstüberwindung", "q4.text": "„Ob Sie glauben, dass Sie es können, oder ob Sie glauben, dass Sie es nicht können – in beiden Fällen haben Sie recht.“",
    "q5.topic": "Paare", "q5.text": "„Unreife Liebe sagt: ‚Ich liebe dich, weil ich dich brauche.‘ Reife Liebe sagt: ‚Ich brauche dich, weil ich dich liebe.‘“",
    "q6.topic": "Selbstwert", "q6.text": "„Niemand kann Ihnen das Gefühl geben, minderwertig zu sein, ohne Ihre Zustimmung.“",
    "q7.topic": "Selbstliebe", "q7.text": "„Sie selbst, ebenso wie jede andere Person im ganzen Universum, verdienen Ihre Liebe und Zuneigung.“",
    "q8.topic": "Beziehungen", "q8.text": "„Wenn zwei Persönlichkeiten aufeinandertreffen, ist das wie das Mischen zweier chemischer Substanzen: Wenn es eine Reaktion gibt, verwandeln sich beide.“",
    "q9.topic": "Selbstüberwindung", "q9.text": "„Erfolg ist, von Misserfolg zu Misserfolg zu gehen, ohne die Begeisterung zu verlieren.“",
    "q10.topic": "Sich finden", "q10.text": "„Das Erschreckendste ist, sich selbst vollständig anzunehmen.“",
    "q11.topic": "Paare", "q11.text": "„Wir kommen zur Liebe nicht, indem wir eine perfekte Person finden, sondern indem wir lernen, eine unvollkommene Person vollkommen zu sehen.“",
    "q12.topic": "Wachstum", "q12.text": "„Und es kam der Tag, an dem das Risiko, eng in der Knospe zu bleiben, schmerzhafter war als das Risiko, zu erblühen.“",
    "foot.about": "Professionelle Begleitung in Psychologie, persönlicher Entwicklung, Familien- und Paartherapie. Ein sicherer Raum für Ihr emotionales Wohlbefinden.",
    "foot.contact": "Kontakt", "foot.office": "Büro:",
    "foot.wa": "💬 Per WhatsApp kontaktieren",
    "foot.follow": "Folgen Sie mir",
    "foot.bottom": "© 2025 Jaqui Salinas Terapeuta · Alle Rechte vorbehalten · Mit 💙 gemacht"
  },
  "pt": {
    "pageTitle": "Jaqui Salinas Terapeuta | Psicologia & Desenvolvimento Pessoal",
    "logo.sub": "Terapeuta · Psicologia & Crescimento",
    "nav.services": "Serviços", "nav.about": "Sobre mim", "nav.inspiration": "Inspiração", "nav.contact": "Contato",
    "hero.title": "Seu caminho para o bem-estar emocional e o crescimento pessoal",
    "hero.tagline": "Acompanhamento profissional em terapias individuais, de casal, familiares e no desenvolvimento da sua melhor versão.",
    "hero.text": "Em um espaço seguro e confidencial, trabalho com você para curar, crescer e construir relações mais saudáveis e autênticas. Da psicologia ao desenvolvimento pessoal e à melhoria da marca pessoal, cada processo se adapta a você.",
    "hero.ctaContact": "Ver contato", "hero.ctaServices": "Ver serviços",
    "hero.badge": "Curar é um ato de poder.",
    "photo.quote": "“Uma mulher que se conhece não se perde: ela se encontra.”",
    "about.title": "Olá, sou Jaqui Salinas",
    "about.p1": "Psicóloga e terapeuta dedicada a acompanhar pessoas e casais em seu processo de autoconhecimento, cura emocional e construção de vínculos mais profundos e saudáveis.",
    "about.p2": "Minha abordagem combina ferramentas da psicologia clínica, do desenvolvimento pessoal e da terapia sistêmica para ajudar você a se encontrar e, a partir daí, melhorar seus relacionamentos e seu projeto de vida.",
    "services.title": "Serviços",
    "services.subtitle": "Espaços de acompanhamento pensados para cada necessidade",
    "svc1.t": "Terapias Psicológicas",
    "svc1.d": "Processos terapêuticos individuais voltados para a compreensão das suas emoções, padrões e desafios atuais. Um espaço seguro para curar e crescer.",
    "svc2.t": "Desenvolvimento Pessoal",
    "svc2.d": "Ferramentas práticas e acompanhamento para potencializar seu autoconhecimento, autoestima, resiliência e capacidade de viver com mais plenitude e sentido.",
    "svc3.t": "Melhoria da Marca Pessoal",
    "svc3.d": "Trabalhamos sua autenticidade, presença e narrativa pessoal para que você projete com coerência quem você é, tanto na sua vida quanto no seu ambiente profissional.",
    "svc4.t": "Terapia Familiar",
    "svc4.d": "Espaço para melhorar a comunicação, resolver conflitos e fortalecer os vínculos familiares a partir de um olhar sistêmico e respeitoso.",
    "svc5.t": "Terapia de Casal",
    "svc5.d": "Acompanhamento para se reconectar, melhorar a comunicação, curar feridas e construir uma relação mais consciente, segura e amorosa.",
    "svc6.t": "Encontrar-se",
    "svc6.d": "Processos de introspecção e autoconhecimento profundo para se reconectar com sua essência, valores e propósito de vida.",
    "side.title": "Inspiração & Reflexão",
    "q1.topic": "Amor-próprio", "q1.text": "“Amar a si mesmo é o começo de um romance para toda a vida.”",
    "q2.topic": "Casais", "q2.text": "“A condição principal para a realização do amor é a superação do próprio narcisismo.”",
    "q3.topic": "Encontrar-se", "q3.text": "“Quem não se encaixa no mundo está sempre perto de se encontrar.”",
    "q4.topic": "Superação", "q4.text": "“Se você acredita que pode ou que não pode, nos dois casos você tem razão.”",
    "q5.topic": "Casais", "q5.text": "“O amor imaturo diz: ‘eu te amo porque preciso de você’. O amor maduro diz: ‘preciso de você porque te amo’.”",
    "q6.topic": "Autoestima", "q6.text": "“Ninguém pode fazer você se sentir inferior sem o seu consentimento.”",
    "q7.topic": "Amor-próprio", "q7.text": "“Você, tanto quanto qualquer outra pessoa no universo inteiro, merece seu amor e afeto.”",
    "q8.topic": "Relações", "q8.text": "“Quando duas personalidades se encontram, é como misturar duas substâncias químicas: se há reação, ambas se transformam.”",
    "q9.topic": "Superação", "q9.text": "“O sucesso é ir de fracasso em fracasso sem perder o entusiasmo.”",
    "q10.topic": "Encontrar-se", "q10.text": "“O mais assustador é aceitar a si mesmo por completo.”",
    "q11.topic": "Casais", "q11.text": "“Não chegamos a amar encontrando uma pessoa perfeita, mas aprendendo a ver perfeitamente uma pessoa imperfeita.”",
    "q12.topic": "Crescimento", "q12.text": "“E chegou o dia em que o risco de permanecer dentro do casulo era mais doloroso do que o risco de florescer.”",
    "foot.about": "Acompanhamento profissional em psicologia, desenvolvimento pessoal, terapia familiar e de casal. Um espaço seguro para o seu bem-estar emocional.",
    "foot.contact": "Contato", "foot.office": "Escritório:",
    "foot.wa": "💬 Contato pelo WhatsApp",
    "foot.follow": "Siga-me",
    "foot.bottom": "© 2025 Jaqui Salinas Terapeuta · Todos os direitos reservados · Feito com 💙"
  },
  "zh": {
    "pageTitle": "Jaqui Salinas 心理治疗师 | 心理学与个人成长",
    "logo.sub": "Terapeuta · 心理学与成长",
    "nav.services": "服务", "nav.about": "关于我", "nav.inspiration": "灵感", "nav.contact": "联系",
    "hero.title": "通往情绪健康与个人成长的道路",
    "hero.tagline": "为个人、伴侣、家庭治疗以及成为最好的自己提供专业陪伴。",
    "hero.text": "在一个安全而保密的空间里，我陪伴您疗愈、成长，建立更健康、更真实的关系。从心理学到个人成长与个人品牌提升，每一个过程都因您而调整。",
    "hero.ctaContact": "查看联系方式", "hero.ctaServices": "查看服务",
    "hero.badge": "疗愈是一种力量。",
    "photo.quote": "“了解自己的女人不会迷失：她会找到自己。”",
    "about.title": "您好，我是 Jaqui Salinas",
    "about.p1": "我是一名心理学家和治疗师，致力于陪伴个人与伴侣走过自我认知、情绪疗愈的过程，建立更深刻、更健康的关系。",
    "about.p2": "我的方法结合临床心理学、个人成长与系统式治疗的工具，帮助您与自己相遇，并由此改善您的人际关系与人生规划。",
    "services.title": "服务",
    "services.subtitle": "为每一种需求而设的陪伴空间",
    "svc1.t": "心理治疗",
    "svc1.d": "个人治疗过程，帮助您理解自己的情绪、模式与当前挑战。这是一个安全疗愈与成长的空间。",
    "svc2.t": "个人成长",
    "svc2.d": "实用工具与陪伴，帮助您提升自我认知、自尊、韧性，以及活得更充实、更有意义的能力。",
    "svc3.t": "个人品牌提升",
    "svc3.d": "我们打磨您的真实性、气场与个人叙事，让您在生活与职业环境中始终如一地展现真实的自己。",
    "svc4.t": "家庭治疗",
    "svc4.d": "以系统化与尊重的视角，改善沟通、化解冲突、加强家庭纽带的空间。",
    "svc5.t": "伴侣治疗",
    "svc5.d": "陪伴您重新连接、改善沟通、疗愈伤口，建立一段更有意识、更安全、更有爱的伴侣关系。",
    "svc6.t": "认识自己",
    "svc6.d": "通过内省与深层自我认知，重新连接自己的本质、价值观与人生目标。",
    "side.title": "灵感与反思",
    "q1.topic": "自爱", "q1.text": "“爱自己是一场持续一生的浪漫的开始。”",
    "q2.topic": "伴侣", "q2.text": "“实现爱的主要条件，是克服自身的自恋。”",
    "q3.topic": "认识自己", "q3.text": "“无法融入世界的人，往往离找到自己最近。”",
    "q4.topic": "超越自我", "q4.text": "“无论您相信自己能做到还是做不到，您都是对的。”",
    "q5.topic": "伴侣", "q5.text": "“不成熟的爱说：‘我爱你，因为我需要你。’成熟的爱说：‘我需要你，因为我爱你。’”",
    "q6.topic": "自尊", "q6.text": "“没有您的同意，没有人能让您感到自卑。”",
    "q7.topic": "自爱", "q7.text": "“您和宇宙中的任何人一样，都值得拥有自己的爱与关怀。”",
    "q8.topic": "人际关系", "q8.text": "“当两个人格相遇，就像混合两种化学物质：如果产生反应，双方都会改变。”",
    "q9.topic": "超越自我", "q9.text": "“成功就是从一次失败走向另一次失败，而不失去热情。”",
    "q10.topic": "认识自己", "q10.text": "“最可怕的事，是全然接纳自己。”",
    "q11.topic": "伴侣", "q11.text": "“我们学会爱，不是因为找到了一个完美的人，而是学会完美地看待一个不完美的人。”",
    "q12.topic": "成长", "q12.text": "“终于有一天，留在茧中的风险比绽放的风险更令人痛苦。”",
    "foot.about": "心理学、个人成长、家庭与伴侣治疗的专业陪伴。为您的情绪健康提供一个安全的空间。",
    "foot.contact": "联系", "foot.office": "办公室：",
    "foot.wa": "💬 通过 WhatsApp 联系",
    "foot.follow": "关注我",
    "foot.bottom": "© 2025 Jaqui Salinas Terapeuta · 版权所有 · 用 💙 制作"
  }
  };

  var originals = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (originals[k] == null) originals[k] = el.innerHTML;
  });

  function applyLang(lang) {
    var dict = I18N[lang];
    if (!dict) return;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.innerHTML = dict[k];
      else if (originals[k] != null) el.innerHTML = originals[k];
    });
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    try { localStorage.setItem('jaqui-lang', lang); } catch (e) {}
  }

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  var saved = null;
  try { saved = localStorage.getItem('jaqui-lang'); } catch (e) {}
  if (saved && I18N[saved]) applyLang(saved);
})();
