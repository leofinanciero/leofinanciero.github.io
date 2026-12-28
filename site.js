const translations = {
  'Tema': ['Theme', 'Thème', 'Tema'],
  'Sistema': ['System', 'Système', 'Sistema'],
  'Claro': ['Light', 'Clair', 'Claro'],
  'Oscuro': ['Dark', 'Sombre', 'Escuro'],
  'Idioma': ['Language', 'Langue', 'Idioma'],
  'Asesoría': ['Advisory', 'Conseil', 'Assessoria'],
  'Herramientas': ['Tools', 'Outils', 'Ferramentas'],
  'Contacto': ['Contact', 'Contact', 'Contato'],
  'Guanajuato · México': ['Guanajuato · Mexico', 'Guanajuato · Mexique', 'Guanajuato · México'],
  'intro': ['I help you compare mortgage options and build an investment strategy around your goals.', 'Je vous aide à comparer les prêts immobiliers et à élaborer une stratégie d’investissement adaptée à vos objectifs.', 'Ajudo você a comparar opções de financiamento imobiliário e a definir uma estratégia de investimento alinhada aos seus objetivos.'],
  'Hablemos': ['Let’s talk', 'Parlons-en', 'Vamos conversar'],
  'cert': ['Investment Strategy Advisor', 'Conseiller en stratégies d’investissement', 'Assessor em estratégias de investimento'],
  'Ver credencial': ['View credential', 'Voir la certification', 'Ver credencial'],
  'Hipotecas y crédito': ['Mortgages and credit', 'Prêts immobiliers et crédit', 'Financiamento imobiliário e crédito'],
  'mortgage': ['Compare options to buy, build or renovate a home, refinance your mortgage or fund your business.', 'Comparez les options pour acheter, construire ou rénover votre logement, refinancer votre prêt ou financer votre entreprise.', 'Compare opções para comprar, construir ou reformar sua casa, refinanciar seu imóvel ou financiar seu negócio.'],
  'Ver oficina SOC': ['View SOC office', 'Voir l’agence SOC', 'Ver escritório SOC'],
  'Mi perfil SOC': ['My SOC profile', 'Mon profil SOC', 'Meu perfil SOC'],
  'Inversiones': ['Investments', 'Investissements', 'Investimentos'],
  'investment': ['I am a financial advisor affiliated with GBM. My experience includes portfolio management, treasury and financial analysis.', 'Je suis conseiller financier affilié à GBM. Mon expérience couvre la gestion de portefeuille, la trésorerie et l’analyse financière.', 'Sou assessor financeiro afiliado à GBM. Minha experiência inclui gestão de carteiras, tesouraria e análise financeira.'],
  'Directorio GBM': ['GBM directory', 'Annuaire GBM', 'Diretório GBM'],
  'Consultar sobre inversiones': ['Ask about investing', 'Parlons investissement', 'Consultar sobre investimentos'],
  'Noticias en tiempo real': ['Real-time news', 'Actualités en temps réel', 'Notícias em tempo real'],
  'Monitor de mercados financieros': ['Financial markets monitor', 'Suivi des marchés financiers', 'Monitor de mercados financeiros'],
  'Calculadora de impuestos por compraventa de inmuebles': ['Real estate transaction tax calculator', 'Calculateur des impôts sur les transactions immobilières', 'Calculadora de impostos sobre compra e venda de imóveis'],
  'Correo SOC': ['Email SOC', 'E-mail SOC', 'E-mail SOC'],
  'Correo GBM': ['Email GBM', 'E-mail GBM', 'E-mail GBM'],
  'Reducir texto': ['Decrease text size', 'Réduire la taille du texte', 'Diminuir o texto'],
  'Aumentar texto': ['Increase text size', 'Agrandir le texte', 'Aumentar o texto'],
  'Visitas en este navegador': ['Visits in this browser', 'Visites dans ce navigateur', 'Visitas neste navegador'],
  'Hipotecas e inversiones': ['Mortgages and investments', 'Prêts immobiliers et investissements', 'Financiamento imobiliário e investimentos'],
};

const locales = { es: 'es-MX', en: 'en-US', fr: 'fr-FR', pt: 'pt-BR' };
const translationOrder = ['en', 'fr', 'pt'];
const root = document.documentElement;
const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
const smaller = document.querySelector('#smaller');
const larger = document.querySelector('#larger');
const clock = document.querySelector('#clock');
const visits = document.querySelector('#visits');
const labels = [...document.querySelectorAll('[data-t]')].map(element => ({
  element,
  key: element.dataset.t,
  spanish: element.textContent,
}));

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function save(key, value) {
  try { localStorage.setItem(key, String(value)); } catch {}
}

const oldVisits = Number(read('visits'));
const count = Number.isSafeInteger(oldVisits) && oldVisits >= 0 ? oldVisits + 1 : 1;
save('visits', count);

let dateFormat;
let size = Number(root.style.fontSize.replace('%', '')) || 100;

function tick() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = dateFormat.format(now);
}

function setLanguage(code) {
  const index = translationOrder.indexOf(code);
  const translate = (key, spanish = key) => translations[key]?.[index] ?? spanish;
  const locale = locales[code];
  language.value = code;
  root.lang = code;
  labels.forEach(({ element, key, spanish }) => {
    element.textContent = translate(key, spanish);
  });
  document.title = 'Leo Flores | ' + translate('Hipotecas e inversiones');
  smaller.setAttribute('aria-label', translate('Reducir texto'));
  larger.setAttribute('aria-label', translate('Aumentar texto'));
  dateFormat = new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium', timeStyle: 'medium', timeZone: 'America/Mexico_City',
  });
  clock.title = 'Guanajuato';
  visits.textContent = translate('Visitas en este navegador') + ' · ' + count.toLocaleString(locale);
  document.querySelector('#year').textContent = new Intl.DateTimeFormat('es-MX', {
    year: 'numeric', timeZone: 'America/Mexico_City',
  }).format(new Date());
  tick();
}

function resizeText(delta) {
  size = Math.min(150, Math.max(90, size + delta));
  root.style.fontSize = size + '%';
  smaller.disabled = size <= 90;
  larger.disabled = size >= 150;
  save('size', size);
}

const storedLanguage = read('language');
setLanguage(Object.hasOwn(locales, storedLanguage) ? storedLanguage : 'es');
theme.value = ['light', 'dark'].includes(root.dataset.theme) ? root.dataset.theme : 'auto';
resizeText(0);
setInterval(tick, 1000);

language.addEventListener('change', () => {
  setLanguage(language.value);
  save('language', language.value);
});
theme.addEventListener('change', () => {
  root.dataset.theme = theme.value;
  save('theme', theme.value);
});
smaller.addEventListener('click', () => resizeText(-10));
larger.addEventListener('click', () => resizeText(10));
