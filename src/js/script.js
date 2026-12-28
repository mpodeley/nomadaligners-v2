document.addEventListener('DOMContentLoaded', function () {

  const isEn = document.documentElement.lang.startsWith('en');

  // --- Site constants (kept aligned with src/_data/site.json) ---
  const WA_NUMBER = '5491128892043';
  const DOCTURNO_URL = 'https://paciente.docturno.com/agenda/ortodonciafast/tkach-daniela?originType=clinic-page&';
  const SMILEVIEW_BASE = 'https://providerbio-latam.invisalign.com/sv/c22755130';
  const smileUrl = content =>
    `${SMILEVIEW_BASE}?utm_source=site&utm_medium=evaluator&utm_campaign=smileview&utm_content=${content}`;
  const waUrl = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  // --- 1. EVALUATOR COPY ---
  const ui = {
    es: {
      description: 'Descripción', causes: 'Causas comunes', consequences: 'Consecuencias', why: 'Por qué corregirlo',
      duration: 'Duración estimada', learnMore: 'Ver guía completa', smile: '✨ Probá tu nueva sonrisa en 60s',
      book: 'Agendar turno online', whatsapp: 'Consultar por WhatsApp', sendPhoto: 'Enviar foto por WhatsApp',
      unknownTitle: 'No pasa nada',
      unknownText: 'Es muy común no estar seguro. Mandanos una foto de tu sonrisa por WhatsApp y te decimos qué tipo de corrección conviene. También podés probar la simulación de sonrisa con la herramienta oficial de Invisalign.',
      unknownLink: { url: '/alineadores-invisibles-palermo/', label: 'Ver cómo trabajamos' },
      unknownWa: 'Hola, no sé qué tratamiento necesito. Te mando una foto de mi sonrisa.'
    },
    en: {
      description: 'What it is', causes: 'Common causes', consequences: 'What it can lead to', why: 'Why correct it',
      duration: 'Estimated duration', learnMore: 'See all services', smile: '✨ Preview your new smile',
      book: 'Book online', whatsapp: 'Ask us on WhatsApp', sendPhoto: 'Send a photo on WhatsApp',
      unknownTitle: 'No problem',
      unknownText: 'Not being sure is very common. Send us a photo of your smile on WhatsApp and we will tell you what kind of correction makes sense. You can also try the official Invisalign smile preview.',
      unknownLink: { url: '/en/services/', label: 'See all services' },
      unknownWa: "Hi, I'm not sure which treatment I need. Here is a photo of my smile."
    }
  }[isEn ? 'en' : 'es'];

  const pathologyData = isEn ? {
    "apiñamiento": {
      title: "Crowding",
      description: "There is not enough room for the teeth to line up properly.",
      causes: "Lack of bone space, large teeth, early loss of baby teeth.",
      consequences: "Harder to clean, higher risk of cavities and gum inflammation, bite problems.",
      why_correct: "Easier cleaning, better function, and a straighter smile.",
      treatment_focus: "<strong>Clear aligners</strong> are a discreet way to correct crowding.",
      duration_range: "6–18 months",
      wa_text: "Hi, I'd like to ask about aligners for crowding."
    },
    "diastemas": {
      title: "Gaps (diastemas)",
      description: "Visible spaces between teeth.",
      causes: "Mismatch between tooth and jaw size, a thick lip frenum, habits.",
      consequences: "Aesthetic impact, possible speech difficulty, food trapping.",
      why_correct: "Better aesthetics and function, and healthier gums.",
      treatment_focus: "<strong>Clear aligners</strong> close these spaces gradually and in a controlled way.",
      duration_range: "6–12 months",
      wa_text: "Hi, I'd like to ask about aligners to close gaps between my teeth."
    },
    "mordida_cruzada": {
      title: "Crossbite",
      description: "One or more upper teeth bite inside the lower ones.",
      causes: "Genetics, uneven jaw growth, habits.",
      consequences: "Abnormal wear, jaw joint problems, less efficient chewing.",
      why_correct: "A functional bite and less wear over time.",
      treatment_focus: "<strong>Clear aligners</strong>, often combined with elastics, can correct many cases.",
      duration_range: "12–24 months",
      wa_text: "Hi, I'd like to ask about aligners for a crossbite."
    },
    "sobremordida": {
      title: "Deep overbite",
      description: "The upper teeth cover too much of the lower teeth when you bite.",
      causes: "Genetics, oral habits, bone development.",
      consequences: "Wear on the lower teeth, gum problems, jaw pain.",
      why_correct: "Prevents early wear and improves how the jaw works.",
      treatment_focus: "In many cases <strong>aligners</strong> with auxiliaries such as elastics can improve the bite.",
      duration_range: "12–24 months",
      wa_text: "Hi, I'd like to ask about aligners for a deep overbite."
    },
    "mordida_abierta": {
      title: "Open bite",
      description: "Upper and lower teeth do not touch when you close your mouth, usually at the front.",
      causes: "Prolonged pacifier use, thumb sucking, tongue thrust.",
      consequences: "Difficulty biting and speaking, overload on the back teeth.",
      why_correct: "Restores chewing and improves the look of your smile.",
      treatment_focus: "<strong>Aligners</strong> can work well, especially for front open bites.",
      duration_range: "12–24+ months",
      wa_text: "Hi, I'd like to ask about aligners for an open bite."
    },
    "prognatismo": {
      title: "Class III (underbite)",
      description: "The lower jaw sits further forward than the upper one.",
      causes: "Mostly genetic and related to bone growth.",
      consequences: "Chewing problems, joint discomfort, concave facial profile.",
      why_correct: "Improves function and aesthetics; in some cases it reduces joint overload.",
      treatment_focus: "Mild or moderate cases can be camouflaged with <strong>aligners</strong>; severe cases may need surgery.",
      duration_range: "18–24+ months",
      wa_text: "Hi, I'd like to ask about aligners for a class III bite."
    }
  } : {
    "apiñamiento": {
      title: "Apiñamiento Dental",
      description: "Cuando no hay espacio suficiente para que los dientes se alineen correctamente.",
      causes: "Falta de espacio óseo, dientes grandes, pérdida temprana de dientes de leche.",
      consequences: "Dificulta la higiene, riesgo de caries/gingivitis, problemas de mordida, estética.",
      why_correct: "Facilita la limpieza, previene enfermedades, mejora función y estética.",
      treatment_focus: "Los <strong>alineadores invisibles</strong> son ideales para corregir el apiñamiento de forma discreta y eficiente.",
      duration_range: "6–18 meses",
      learn_more_url: "/apinamiento-alineadores/",
      wa_text: "Hola, me interesa consultar sobre alineadores para apiñamiento."
    },
    "diastemas": {
      title: "Diastemas (Dientes Separados)",
      description: "Espacios visibles entre dientes.",
      causes: "Desproporción dientes/maxilar, frenillo labial grueso, hábitos.",
      consequences: "Impacto estético, posible dificultad fonética, acumulación de comida.",
      why_correct: "Mejora estética, función y previene problemas de encías.",
      treatment_focus: "Los <strong>alineadores invisibles</strong> cierran estos espacios de manera controlada y estética.",
      duration_range: "6–12 meses",
      learn_more_url: "/diastemas-alineadores/",
      wa_text: "Hola, me interesa consultar sobre alineadores para diastemas."
    },
    "mordida_cruzada": {
      title: "Mordida Cruzada",
      description: "Uno o más dientes superiores muerden por dentro de los inferiores.",
      causes: "Genética, desarrollo desigual maxilares, hábitos.",
      consequences: "Desgaste dental anormal, problemas ATM, asimetría facial, masticación ineficiente.",
      why_correct: "Logra mordida funcional, previene desgaste y problemas articulares, mejora simetría.",
      treatment_focus: "<strong>Alineadores invisibles</strong>, a menudo con auxiliares (elásticos), pueden corregir muchos casos.",
      duration_range: "12–24 meses",
      learn_more_url: "/mordida-cruzada-alineadores/",
      wa_text: "Hola, me interesa consultar sobre alineadores para mordida cruzada."
    },
    "sobremordida": {
      title: "Sobremordida Aumentada",
      description: "Los dientes superiores cubren excesivamente a los inferiores al morder.",
      causes: "Genética, hábitos orales, desarrollo óseo.",
      consequences: "Desgaste de dientes inferiores, problemas en encías, dolor mandibular.",
      why_correct: "Evita el desgaste prematuro y mejora la funcionalidad de la mandíbula.",
      treatment_focus: "En muchos casos, con <strong>alineadores</strong> y auxiliares (como elásticos) se puede mejorar la relación de mordida.",
      duration_range: "12–24 meses",
      learn_more_url: "/sobremordida-mordida-abierta-prognatismo/",
      wa_text: "Hola, me interesa consultar sobre alineadores para sobremordida."
    },
    "mordida_abierta": {
      title: "Mordida Abierta",
      description: "Los dientes superiores e inferiores no se tocan al cerrar la boca (generalmente al frente).",
      causes: "Uso prolongado de chupete, chuparse el dedo, empuje lingual.",
      consequences: "Dificultad para morder y hablar, sobrecarga en dientes posteriores.",
      why_correct: "Restaura la función masticatoria y mejora la estética de la sonrisa.",
      treatment_focus: "El tratamiento con <strong>alineadores</strong> puede ser muy efectivo, sobre todo en mordida abierta anterior.",
      duration_range: "12–24+ meses",
      learn_more_url: "/sobremordida-mordida-abierta-prognatismo/",
      wa_text: "Hola, me interesa consultar sobre alineadores para mordida abierta."
    },
    "prognatismo": {
      title: "Prognatismo (Clase III)",
      description: "La mandíbula inferior se proyecta hacia adelante más que la superior.",
      causes: "Principalmente genético y de desarrollo óseo.",
      consequences: "Problemas para masticar, molestias articulares, perfil facial cóncavo.",
      why_correct: "Mejora función y estética; en algunos casos reduce sobrecarga articular.",
      treatment_focus: "Casos leves o moderados pueden camuflarse con <strong>alineadores</strong>; casos severos pueden requerir cirugía.",
      duration_range: "18–24+ meses",
      learn_more_url: "/sobremordida-mordida-abierta-prognatismo/",
      wa_text: "Hola, me interesa consultar sobre alineadores para clase III o prognatismo."
    }
  };

  // --- 2. EVALUATOR LOGIC ---
  const options = document.querySelectorAll('.bite-option');
  const detailsContainer = document.getElementById('details');

  // WhatsApp goes first: it is the channel the practice answers fastest.
  function renderButtons({ wa, waLabel, content, link }) {
    return `
      <div class="details-buttons">
        <a href="${waUrl(wa)}" target="_blank" rel="noopener" class="btn btn-whatsapp-contact" data-cta="whatsapp-evaluator-${content}">
          <img src="/img/WhatsApp.svg" alt="" class="whatsapp-icon"> ${waLabel}
        </a>
        <a href="${smileUrl('evaluator-' + content)}" target="_blank" rel="noopener" class="btn btn-smileview" data-cta="smileview-evaluator-${content}">${ui.smile}</a>
        <a href="${DOCTURNO_URL}" target="_blank" rel="noopener" class="btn btn-secondary" data-cta="docturno-evaluator-${content}">${ui.book}</a>
        <a href="${link.url}" class="btn btn-secondary" data-cta="evaluator-learn-more-${content}">${link.label}</a>
      </div>
    `;
  }

  function renderPathology(key) {
    const data = pathologyData[key];
    if (!data) return null;
    return `
      <h3>${data.title}</h3>
      <p><strong>${ui.description}:</strong> ${data.description}</p>
      <p><strong>${ui.causes}:</strong> ${data.causes}</p>
      <p><strong>${ui.consequences}:</strong> ${data.consequences}</p>
      <p><strong>${ui.why}:</strong> ${data.why_correct}</p>
      <p>${data.treatment_focus}</p>
      <em>${ui.duration}: ${data.duration_range}</em>
    ` + renderButtons({
      wa: data.wa_text,
      waLabel: ui.whatsapp,
      content: key,
      link: { url: data.learn_more_url || '/en/services/', label: ui.learnMore }
    });
  }

  function renderUnknown() {
    return `
      <h3>${ui.unknownTitle}</h3>
      <p>${ui.unknownText}</p>
    ` + renderButtons({ wa: ui.unknownWa, waLabel: ui.sendPhoto, content: 'unknown', link: ui.unknownLink });
  }

  if (options.length > 0 && detailsContainer) {
    options.forEach(option => {
      option.addEventListener('click', function () {
        const key = this.dataset.pathology;
        const html = key === 'unknown' ? renderUnknown() : renderPathology(key);

        if (html) {
          detailsContainer.innerHTML = html;
          detailsContainer.style.display = 'block';
          detailsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
          fireCta(`evaluator-pathology-${key}`);
        } else {
          detailsContainer.style.display = 'none';
        }
      });
    });
  }

  // --- 3. MOBILE MENU ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  function toggleMenu(open) {
    hamburger.classList.toggle('active', open);
    navMenu.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
  }
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => toggleMenu(!navMenu.classList.contains('active')));
    navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
  }

  // --- 4. FOOTER YEAR ---
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // --- 5. FLOATING WHATSAPP: hidden while the hero's own button is on screen ---
  const waFloat = document.querySelector('.wa-float');
  const heroWa = document.querySelector('.hero .btn-whatsapp-contact, .sr-hero .btn-whatsapp-contact');
  if (waFloat && heroWa && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => waFloat.classList.toggle('is-hidden', entry.isIntersecting)).observe(heroWa);
  }

  // --- 6. CTA TRACKING (delegated) ---
  // Active only when site.gaMeasurementId is set. WhatsApp clicks also count as
  // GA4 `generate_lead`, so they can be marked as conversions.
  function fireCta(id) {
    if (typeof window.gtag !== 'function') return;
    const params = { cta_id: id, page_path: location.pathname };
    window.gtag('event', 'cta_click', params);
    if (id.startsWith('whatsapp')) window.gtag('event', 'generate_lead', Object.assign({ method: 'whatsapp' }, params));
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-cta]');
    if (link) fireCta(link.dataset.cta);
  });
});
