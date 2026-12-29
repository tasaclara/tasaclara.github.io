/* Entidades REALES de Bolivia.
 *  bcbKey : nombre con el que aparecen en la publicación semanal de tasas del BCB
 *           ("Información sobre el interés", hojas ACT y PAS). Úsalo para enlazar tasas.
 *  website: página web oficial. El botón "Solicitar" lleva aquí (o a la página de
 *           producto que encuentre el actualizador). null = no verificada todavía.
 *  logo   : archivo en img/entidades/, tomado de la web oficial de la entidad o de su prospecto
 *           publicado por ASFI. Solo identifica a la entidad. Sin logo se muestran sus iniciales.
 *  logoBg : color de fondo cuando el logo oficial va sobre color (por ejemplo, letras blancas).
 *  crawl  : si el actualizador debe revisar la web en busca de productos nuevos.
 * Dominios verificados con fuentes públicas (dic. 2026). Revisa y completa los que faltan. */
(function (root) {
  var B = 'Banco múltiple', MF = 'Banco múltiple (microfinanzas)', PY = 'Banco PYME', EFV = 'Entidad financiera de vivienda',
    CAC = 'Cooperativa de ahorro y crédito', IFD = 'Institución financiera de desarrollo';
  var entities = [
    { id: 'bnb', name: 'Banco Nacional de Bolivia (BNB)', bcbKey: 'NACIONAL DE BOLIVIA', type: B, regulator: 'ASFI', color: '#00589b', logo: 'bnb.webp', website: 'https://www.bnb.com.bo', crawl: true },
    { id: 'bmsc', name: 'Banco Mercantil Santa Cruz', bcbKey: 'MERCANTIL SANTA CRUZ', type: B, regulator: 'ASFI', color: '#00843d', logo: 'bmsc.webp', logoBg: '#286140', website: 'https://www.bmsc.com.bo', crawl: true },
    { id: 'bcp', name: 'Banco de Crédito de Bolivia (BCP)', bcbKey: 'CRÉDITO DE BOLIVIA', type: B, regulator: 'ASFI', color: '#0033a0', logo: 'bcp.webp', website: 'https://www.bcp.com.bo', crawl: true },
    { id: 'bisa', name: 'Banco BISA', bcbKey: 'BISA', type: B, regulator: 'ASFI', color: '#003b71', logo: 'bisa.webp', website: 'https://www.bisa.com', crawl: true },
    { id: 'union', name: 'Banco Unión', bcbKey: 'UNIÓN', type: 'Banco múltiple (público)', regulator: 'ASFI', color: '#1b4f9c', logo: 'union.webp', website: 'https://www.bancounion.com.bo', crawl: true },
    { id: 'baneco', name: 'Banco Económico', bcbKey: 'ECONÓMICO', type: B, regulator: 'ASFI', color: '#e30613', logo: 'baneco.webp', logoBg: '#e52229', website: 'https://www.baneco.com.bo', crawl: true },
    { id: 'ganadero', name: 'Banco Ganadero', bcbKey: 'GANADERO', type: B, regulator: 'ASFI', color: '#00693c', logo: 'ganadero.webp', logoBg: '#1a5126', website: 'https://www.bg.com.bo', crawl: true },
    { id: 'bancosol', name: 'BancoSol', bcbKey: 'SOLIDARIO', type: MF, regulator: 'ASFI', color: '#f39200', logo: 'bancosol.webp', website: 'https://www.bancosol.com.bo', crawl: true },
    { id: 'fie', name: 'Banco FIE', bcbKey: 'FIE', type: MF, regulator: 'ASFI', color: '#d4001a', logo: 'fie.webp', website: 'https://www.bancofie.com.bo', crawl: true },
    { id: 'fortaleza', name: 'Banco Fortaleza', bcbKey: 'FORTALEZA', type: MF, regulator: 'ASFI', color: '#7a1f5c', logo: 'fortaleza.webp', website: 'https://www.bancofortaleza.com.bo', crawl: true },
    { id: 'prodem', name: 'Banco Prodem', bcbKey: 'PRODEM', type: MF, regulator: 'ASFI', color: '#00a3e0', website: 'https://www.prodem.bo', crawl: true },
    { id: 'comunidad', name: 'Banco PYME de la Comunidad', bcbKey: 'DE LA COMUNIDAD', type: PY, regulator: 'ASFI', color: '#5b6b2f', logo: 'comunidad.webp', website: null },
    { id: 'ecofuturo', name: 'Banco PYME Ecofuturo', bcbKey: 'ECO FUTURO', type: PY, regulator: 'ASFI', color: '#2e7d32', logo: 'ecofuturo.webp', website: null },
    { id: 'laprimera', name: 'EFV La Primera', bcbKey: 'LA PRIMERA', type: EFV, regulator: 'ASFI', color: '#8d6e63', logo: 'laprimera.webp', logoBg: '#ec6707', website: null },
    { id: 'promotora', name: 'EFV Promotora', bcbKey: 'PROMOTORA', type: EFV, regulator: 'ASFI', color: '#6d4c41', website: null },
    { id: 'jesusnazareno', name: 'Cooperativa Jesús Nazareno', bcbKey: 'JESÚS NAZARENO', type: CAC, regulator: 'ASFI', color: '#4527a0', logo: 'jesusnazareno.webp', website: null },
    { id: 'sanmartin', name: 'Cooperativa San Martín de Porres', bcbKey: 'SAN MARTÍN DE PORRES', type: CAC, regulator: 'ASFI', color: '#5e35b1', logo: 'sanmartin.webp', website: null },
    { id: 'fatima', name: 'Cooperativa Fátima', bcbKey: 'FÁTIMA', type: CAC, regulator: 'ASFI', color: '#3949ab', logo: 'fatima.webp', website: null },
    { id: 'loyola', name: 'Cooperativa Loyola', bcbKey: 'LOYOLA', type: CAC, regulator: 'ASFI', color: '#283593', website: null },
    { id: 'crecer', name: 'IFD Crecer', bcbKey: 'IFD CRECER', type: IFD, regulator: 'ASFI', color: '#ad1457', logo: 'crecer.webp', website: null },
    { id: 'promujer', name: 'IFD Pro Mujer', bcbKey: 'IFD PROMUJER', type: IFD, regulator: 'ASFI', color: '#c2185b', logo: 'promujer.webp', website: null },
    { id: 'diaconia', name: 'IFD Diaconía', bcbKey: 'IFD DIACONÍA', type: IFD, regulator: 'ASFI', color: '#00838f', logo: 'diaconia.webp', website: null },
    { id: 'idepro', name: 'IFD Idepro', bcbKey: 'IFD IDEPRO', type: IFD, regulator: 'ASFI', color: '#00695c', logo: 'idepro.webp', website: null },
    { id: 'cidre', name: 'IFD Cidre', bcbKey: 'IFD CIDRE', type: IFD, regulator: 'ASFI', color: '#558b2f', logo: 'cidre.webp', website: null },
    /* Aseguradoras (APS). Fuente de sitios web: Asociación Boliviana de Aseguradores */
    { id: 'univida', name: 'UNIVida (SOAT)', type: 'Aseguradora estatal', regulator: 'APS', color: '#c62828', logo: 'univida.webp', website: 'https://www.univida.bo', crawl: true },
    { id: 'alianza', name: 'Alianza Seguros', type: 'Aseguradora (generales y personas)', regulator: 'APS', color: '#1565c0', logo: 'alianza.webp', website: 'https://www.alianza.com.bo', crawl: true },
    { id: 'bisaseguros', name: 'BISA Seguros', type: 'Aseguradora (generales)', regulator: 'APS', color: '#0d47a1', website: 'https://www.bisaseguros.com', crawl: true },
    { id: 'lbc', name: 'La Boliviana Ciacruz', type: 'Aseguradora (generales y personas)', regulator: 'APS', color: '#00796b', logo: 'lbc.webp', website: 'https://www.lbc.bo', crawl: true },
    { id: 'credinform', name: 'Credinform International', type: 'Aseguradora (generales)', regulator: 'APS', color: '#37474f', website: 'https://www.credinformsa.com', crawl: true },
    { id: 'crediseguro', name: 'Crediseguro', type: 'Aseguradora (generales y personas)', regulator: 'APS', color: '#ef6c00', logo: 'crediseguro.webp', website: 'https://www.crediseguro.com.bo', crawl: true },
    { id: 'fortalezaseg', name: 'Fortaleza Seguros', type: 'Aseguradora (generales y vida)', regulator: 'APS', color: '#6a1b9a', logo: 'fortalezaseg.webp', website: 'https://www.aseguradorafortaleza.com.bo', crawl: true },
    { id: 'illimani', name: 'Seguros Illimani', type: 'Aseguradora (generales)', regulator: 'APS', color: '#2e7d32', logo: 'illimani.webp', website: 'https://www.segurosillimani.com.bo', crawl: true },
    { id: 'msc', name: 'MSC Seguros (Mercantil Santa Cruz Seguros)', type: 'Aseguradora (generales)', regulator: 'APS', color: '#1b5e20', logo: 'msc.webp', logoBg: '#006341', website: 'https://segurosmsc.com', crawl: true },
    { id: 'nacional', name: 'Nacional Seguros', type: 'Aseguradora (generales, vida y salud)', regulator: 'APS', color: '#b71c1c', logo: 'nacional.webp', website: 'https://www.nacionalseguros.com.bo', crawl: true },
    { id: 'vitalicia', name: 'La Vitalicia Seguros', type: 'Aseguradora (vida)', regulator: 'APS', color: '#4a148c', logo: 'vitalicia.webp', logoBg: '#007c58', website: 'https://www.lavitaliciaseguros.com', crawl: true },
    { id: 'gestora', name: 'Gestora Pública de la Seguridad Social de Largo Plazo', type: 'Seguridad social de largo plazo', regulator: 'APS', color: '#263238', logo: 'gestora.webp', website: 'https://www.gestora.bo', crawl: true }
  ];
  root.TC = root.TC || {};
  root.TC.data = root.TC.data || {};
  root.TC.data.entities = entities;
  if (typeof module !== 'undefined' && module.exports) module.exports = { entities: entities };
})(typeof window !== 'undefined' ? window : globalThis);
