/* Contenido de Educación Financiera por categoría, en lenguaje simple. */
(function (root) {
  var G = { // glosario compartido
    interes: ['Interés', 'Lo que pagas por usar dinero prestado, o lo que te pagan por prestarle tu dinero al banco. Es el "precio" del dinero.'],
    tea: ['Tasa efectiva anual (TEA)', 'El costo o ganancia real en un año, ya sumando cómo se acumulan los intereses mes a mes. Es la mejor tasa para comparar.'],
    tna: ['Tasa nominal', 'Una tasa "de lista" que no incluye el efecto de acumular intereses. Suele verse más baja que la efectiva, así que no las mezcles al comparar.'],
    cuota: ['Cuota mensual', 'El monto fijo que pagas cada mes. Incluye una parte del capital, los intereses y, a veces, seguros.'],
    amortizacion: ['Amortización', 'La parte de tu cuota que realmente reduce lo que debes. Al inicio pagas más intereses y al final más capital.'],
    plazo: ['Plazo', 'El tiempo total que tienes para pagar un crédito, o el tiempo que tu dinero queda guardado en un depósito.'],
    capital: ['Capital', 'El dinero que te prestan o que depositas, sin contar intereses.'],
    desgravamen: ['Seguro de desgravamen', 'Un seguro que paga tu deuda si falleces o quedas con invalidez total. Así tu familia no hereda la deuda.'],
    garantia: ['Garantía', 'Lo que respalda tu crédito si no pagas: un garante (otra persona), una prenda (como un vehículo) o una hipoteca (un inmueble).'],
    tre: ['TRe (tasa de referencia)', 'Una tasa publicada por el Banco Central de Bolivia que algunos créditos usan para ajustar su tasa variable.'],
    liquidez: ['Liquidez', 'Qué tan rápido puedes convertir algo en efectivo sin perder dinero. Una caja de ahorro tiene alta liquidez; un DPF, baja.'],
    dpf: ['DPF', 'Depósito a Plazo Fijo: dejas tu dinero guardado un tiempo acordado y el banco te paga una tasa mayor que en una caja de ahorro.'],
    capitalizacion: ['Capitalización', 'Cuando los intereses ganados se suman a tu saldo y empiezan a generar más intereses ("interés sobre interés").'],
    rciva: ['RC-IVA', 'Impuesto que puede aplicarse sobre los intereses que ganas. Revisa con tu entidad si tu depósito está alcanzado o exento.'],
    fpah: ['Fondo de Protección del Ahorrista', 'Mecanismo que protege parte de los ahorros del público si una entidad regulada tiene problemas, según la normativa vigente.'],
    prima: ['Prima', 'El precio del seguro: lo que pagas (mensual o anual) para estar cubierto.'],
    deducible: ['Deducible', 'La parte del daño que pagas tú antes de que el seguro pague el resto. A mayor deducible, menor prima.'],
    cobertura: ['Cobertura', 'Lo que el seguro sí paga y hasta qué monto. Lo que no está escrito, no está cubierto.'],
    exclusion: ['Exclusión', 'Situaciones que el seguro no cubre, como enfermedades preexistentes o conducir en estado de ebriedad.'],
    siniestro: ['Siniestro', 'El evento que activa el seguro: un choque, un robo, una hospitalización.'],
    carencia: ['Período de carencia', 'Tiempo desde que compras el seguro durante el cual algunas coberturas aún no funcionan.'],
    copago: ['Copago', 'Monto o porcentaje que pagas tú en cada atención médica, aunque tengas seguro.'],
    sumaAsegurada: ['Suma asegurada', 'El monto máximo que pagará el seguro si ocurre el evento cubierto.'],
    beneficiario: ['Beneficiario', 'La persona que recibe el dinero del seguro de vida.'],
    lineaCredito: ['Línea de crédito', 'El máximo que puedes gastar con tu tarjeta. No es dinero tuyo: es un préstamo disponible.'],
    pagoMinimo: ['Pago mínimo', 'Lo mínimo que debes pagar para no caer en mora. Pagar solo el mínimo hace que pagues muchos intereses.'],
    fechaCorte: ['Fecha de corte y de pago', 'La fecha de corte cierra tus compras del mes; la fecha de pago es el último día para pagar sin intereses.'],
    membresia: ['Membresía', 'Cobro anual por tener la tarjeta, la uses o no.'],
    adelanto: ['Adelanto de efectivo', 'Sacar efectivo con la tarjeta de crédito. Cobra comisión e intereses desde el primer día.'],
    mora: ['Mora', 'Atraso en tus pagos. Genera intereses extra y te reporta en la central de riesgos.'],
    centralRiesgo: ['Central de riesgos', 'Registro supervisado por ASFI donde aparece tu historial de deudas. Un buen historial te da mejores tasas.'],
    cuotaInicial: ['Cuota inicial', 'El porcentaje del precio que pagas con tu dinero. El resto lo financia el banco.'],
    hipoteca: ['Hipoteca', 'Garantía sobre un inmueble: si no pagas, la entidad puede ejecutar la propiedad.'],
    viviendaSocial: ['Vivienda de interés social', 'Crédito para primera vivienda con tasas máximas reguladas y valor del inmueble limitado.'],
    prenda: ['Prenda', 'Garantía sobre un bien mueble, como un vehículo, que queda a favor del banco hasta terminar de pagar.'],
    rentabilidad: ['Rentabilidad', 'Cuánto crece tu dinero en un período, expresado en porcentaje.'],
    aporte: ['Aporte', 'El dinero que destinas periódicamente a tu ahorro para el futuro.'],
    interesCompuesto: ['Interés compuesto', 'Ganar intereses sobre los intereses ya ganados. Con los años, es lo que más hace crecer tu ahorro.'],
    riesgo: ['Riesgo', 'La posibilidad de que una inversión rinda menos de lo esperado o incluso pierda valor.'],
    leasing: ['Leasing', 'Alquiler de un bien con opción de comprarlo al final. La entidad es dueña hasta que ejerces la opción.'],
    mantenimiento: ['Mantenimiento', 'Cobro periódico por tener una cuenta abierta. Algunas lo eliminan si mantienes un saldo mínimo.'],
    tipoCambio: ['Tipo de cambio', 'Cuántos bolivianos cuesta un dólar. Si ganas en Bs. y te endeudas en USD, asumes el riesgo de que cambie.']
  };
  function g(keys) { return keys.map(function (k) { return { term: G[k][0], def: G[k][1] }; }); }

  var education = {
    'prestamos-personales': {
      title: '¿Cómo funciona un préstamo personal?',
      summary: 'La entidad te entrega un monto de una sola vez y tú lo devuelves en cuotas mensuales durante un plazo. Cada cuota incluye una parte del capital, los intereses y el seguro de desgravamen. Sirve para gastos puntuales como estudios, una emergencia médica o reunir deudas caras en una sola.',
      when: ['Conviene si tienes un gasto concreto y un ingreso estable para pagar la cuota.', 'Evítalo para gastos del día a día: terminarías pagando intereses por tu consumo corriente.', 'Regla práctica: que la suma de tus cuotas no pase del 30 % al 40 % de tu ingreso.'],
      glossary: g(['tea', 'tna', 'cuota', 'amortizacion', 'desgravamen', 'garantia', 'centralRiesgo', 'tipoCambio'])
    },
    'tarjetas-credito': {
      title: '¿Tarjeta de crédito o de débito?',
      summary: 'La tarjeta de débito usa tu propio dinero: cada compra sale de tu cuenta de ahorro y no genera intereses. La de crédito te presta dinero hasta tu línea: si pagas el total antes de la fecha de pago no pagas intereses, pero si pagas solo una parte el saldo genera intereses altos mes a mes.',
      when: ['Útil para compras planificadas, emergencias y para construir historial crediticio.', 'Paga siempre el total del mes si puedes; el pago mínimo es la trampa más cara.', 'Compara el mantenimiento mensual: una tarjeta barata puede convenir más que una con muchos beneficios que no usas.', 'Para el día a día sin deudas, la tarjeta de débito de tu cuenta suele bastar.'],
      glossary: g(['lineaCredito', 'pagoMinimo', 'fechaCorte', 'tea', 'membresia', 'adelanto', 'mora', 'centralRiesgo'])
    },
    'dpf': {
      title: '¿Cómo funciona un Depósito a Plazo Fijo (DPF)?',
      summary: 'Entregas tu dinero al banco por un plazo fijo (por ejemplo 360 días) y a cambio te paga una tasa mayor que una caja de ahorro. Al vencer recibes tu capital más los intereses, o puedes cobrar intereses cada mes. Si lo retiras antes, pierdes parte de la ganancia.',
      when: ['Conviene para dinero que no necesitarás en el plazo elegido.', 'Antes de un DPF, guarda un fondo de emergencia en una cuenta de ahorro.', 'Plazos más largos pagan más, pero tu dinero queda menos disponible.'],
      glossary: g(['dpf', 'plazo', 'liquidez', 'capitalizacion', 'interes', 'rciva', 'fpah', 'tipoCambio'])
    },
    'cuentas-ahorro': {
      title: '¿Cómo funciona una cuenta de ahorro?',
      summary: 'Es una cuenta donde guardas tu dinero con acceso inmediato: puedes depositar, retirar, transferir o pagar con QR cuando quieras. A cambio, la tasa de interés es baja. Es la base de tus finanzas: aquí va tu fondo de emergencia.',
      when: ['Ideal para tu dinero del día a día y tu fondo de emergencia (3 a 6 meses de gastos).', 'Revisa los costos de mantenimiento y de la tarjeta de débito: pueden comerse los intereses.', 'Si tienes dinero que no usarás en meses, compara con un DPF.'],
      glossary: g(['interes', 'liquidez', 'capitalizacion', 'mantenimiento', 'fpah', 'rciva'])
    },
    'creditos-vehiculares': {
      title: '¿Cómo funciona un crédito vehicular?',
      summary: 'Pagas una cuota inicial con tu dinero y la entidad financia el resto del vehículo. El vehículo queda en prenda hasta terminar de pagar, y normalmente debes contratar un seguro automotor endosado al banco.',
      when: ['Conviene si el vehículo te genera ingresos o ahorro (trabajo, transporte diario).', 'Suma al costo la cuota del seguro vehicular, SOAT, mantenimiento y combustible.', 'Una cuota inicial más alta reduce tu cuota y los intereses totales.', 'Si piensas en un auto eléctrico o híbrido, pregunta por la tasa preferencial: algunos bancos cobran uno o dos puntos menos.'],
      glossary: g(['cuotaInicial', 'prenda', 'tea', 'cuota', 'desgravamen', 'deducible', 'plazo'])
    },
    'creditos-hipotecarios': {
      title: '¿Cómo funciona un crédito hipotecario?',
      summary: 'Es un préstamo de largo plazo (10 a 30 años) para comprar, construir o refaccionar vivienda. El inmueble queda hipotecado como garantía. Si es tu primera vivienda y cumple los límites, puedes acceder a crédito de vivienda de interés social con tasa regulada.',
      when: ['Revisa si calificas para vivienda social: la diferencia de tasa es grande en 20 años.', 'Pregunta si la tasa es fija o variable (TRe + margen) y por cuántos años.', 'Considera gastos adicionales: avalúo, notario, Derechos Reales y seguros.'],
      glossary: g(['hipoteca', 'viviendaSocial', 'tre', 'amortizacion', 'desgravamen', 'cuotaInicial', 'tea'])
    },
    'soat': {
      title: '¿Qué es el SOAT?',
      summary: 'El Seguro Obligatorio de Accidentes de Tránsito cubre a las personas (conductores, pasajeros y peatones) que sufren lesiones o fallecen en un accidente, sin importar quién tuvo la culpa. Es obligatorio cada año y su tarifa la fija el regulador según el tipo y uso del vehículo.',
      when: ['Es obligatorio: circular sin SOAT vigente genera multas.', 'No cubre daños al vehículo ni a terceros materiales: para eso necesitas un seguro vehicular.', 'Como la tarifa es la misma, compara facilidad de compra, canales y atención.'],
      glossary: g(['prima', 'cobertura', 'siniestro', 'beneficiario', 'exclusion'])
    },
    'seguros-vehiculares': {
      title: '¿Cómo funciona un seguro vehicular?',
      summary: 'Pagas una prima anual (o en cuotas) y la aseguradora cubre daños a tu vehículo, robo y responsabilidad civil frente a terceros, según la póliza. En cada siniestro pagas un deducible y el seguro cubre el resto.',
      when: ['Casi siempre obligatorio si tu vehículo está financiado.', 'Compara deducible, cobertura de robo parcial y límite de responsabilidad civil, no solo el precio.', 'Un deducible más alto baja la prima, pero pagarás más en cada reclamo.'],
      glossary: g(['prima', 'deducible', 'cobertura', 'siniestro', 'exclusion', 'sumaAsegurada'])
    },
    'seguros-salud': {
      title: '¿Cómo funciona un seguro de salud privado?',
      summary: 'Pagas una prima mensual y el seguro cubre consultas, exámenes, hospitalización o cirugías hasta un límite anual. Suele complementar la atención de la Caja de salud. La prima sube con la edad y con el número de dependientes.',
      when: ['Revisa la red de clínicas en tu ciudad antes de contratar.', 'Lee los períodos de carencia (maternidad, cirugías) y las exclusiones por preexistencias.', 'Compara copagos: una prima baja con copagos altos puede salir cara si usas mucho el seguro.'],
      glossary: g(['prima', 'copago', 'carencia', 'cobertura', 'exclusion', 'deducible'])
    },
    'seguros-vida': {
      title: '¿Cómo funciona un seguro de vida?',
      summary: 'Si fallece el asegurado, la aseguradora entrega la suma asegurada a los beneficiarios. El seguro temporal solo protege y es económico; el seguro con ahorro devuelve parte de lo pagado, pero cuesta mucho más.',
      when: ['Conviene si otras personas dependen de tu ingreso.', 'Una referencia común: suma asegurada de 5 a 10 veces tu ingreso anual.', 'Designa beneficiarios claros y actualízalos.'],
      glossary: g(['sumaAsegurada', 'beneficiario', 'prima', 'exclusion', 'carencia', 'cobertura'])
    },
    'seguros-viaje': {
      title: '¿Cómo funciona un seguro de viaje?',
      summary: 'Cubre gastos médicos, pérdida de equipaje o cancelación mientras viajas. En el exterior, una hospitalización puede costar miles de dólares; el seguro la paga hasta su límite. Algunos países lo exigen para entrar.',
      when: ['Para Europa (Schengen) se exige cobertura médica mínima: verifica el requisito vigente.', 'Para Norteamérica elige montos médicos altos.', 'Si viajas varias veces al año, compara con un plan anual.'],
      glossary: g(['cobertura', 'prima', 'deducible', 'exclusion', 'siniestro'])
    },
    'pensiones': {
      title: '¿Cómo funciona el ahorro de largo plazo?',
      summary: 'Aportar una cantidad cada mes durante muchos años permite que el interés compuesto haga crecer tu ahorro. En Bolivia, los aportes obligatorios van al Sistema Integral de Pensiones; además puedes hacer aportes voluntarios o invertir en fondos y seguros con ahorro.',
      when: ['Empezar temprano pesa más que aportar mucho tarde.', 'Mira las comisiones: un 1 % anual de diferencia cambia mucho el resultado en 20 años.', 'Más rentabilidad esperada suele significar más riesgo y menos garantía.'],
      glossary: g(['aporte', 'interesCompuesto', 'rentabilidad', 'riesgo', 'liquidez', 'tipoCambio'])
    },
    'otros': {
      title: 'Otros productos financieros',
      summary: 'Aquí encontrarás productos como microcréditos productivos, leasing, fondos de inversión y boletas de garantía. Cada uno resuelve una necesidad específica: financiar un negocio, usar maquinaria sin comprarla al contado o invertir con liquidez.',
      when: ['El crédito productivo tiene tasas reguladas más bajas, pero solo para actividades productivas.', 'Un fondo de inversión no tiene rendimiento garantizado.', 'Pregunta siempre por todos los costos, no solo por la tasa.'],
      glossary: g(['leasing', 'rentabilidad', 'riesgo', 'garantia', 'tea', 'liquidez'])
    }
  };

  root.TC = root.TC || {};
  root.TC.data = root.TC.data || {};
  root.TC.data.education = education;
  root.TC.data.glossaryAll = Object.keys(G).map(function (k) { return { term: G[k][0], def: G[k][1] }; })
    .sort(function (a, b) { return a.term.localeCompare(b.term, 'es'); });
})(typeof window !== 'undefined' ? window : globalThis);
