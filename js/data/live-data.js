/* ARCHIVO GENERADO por scripts/update-data.js — no lo edites a mano.
 * Fuente de tasas: Banco Central de Bolivia, "Información sobre el interés".
 * act = [Empresarial, PYME, Microcrédito, Consumo, Vivienda]
 * pas = [Caja de ahorro, DPF 30, 60, 90, 180, 360, 720, 1080, Mayor] (días). 0 = sin operaciones esa semana. */
(function (root) {
  var live = {
  "generatedAt": "2026-12-21T07:38:12-04:00",
  "status": {
    "checkedAt": "2026-12-21T07:38:12-04:00",
    "sources": {
      "rates": {
        "checkedAt": "2026-12-21T07:38:12-04:00",
        "status": "error",
        "error": "No se pudo leer la semana de la publicación (\"Semana del 30 al 6 de diciembre de 2026\")",
        "updatedAt": "2026-12-04T17:20:00-04:00"
      },
      "exchange": {
        "checkedAt": "2026-12-21T07:38:12-04:00",
        "status": "ok",
        "lastSuccessAt": "2026-12-21T07:38:12-04:00",
        "updatedAt": "2026-12-19T07:23:48-04:00"
      },
      "catalog": {
        "checkedAt": "2026-12-21T07:38:12-04:00",
        "status": "ok",
        "lastSuccessAt": "2026-12-21T07:38:12-04:00",
        "updatedAt": "2026-12-19T07:23:48-04:00",
        "failedEntities": [
          "bnb",
          "bmsc",
          "fie",
          "prodem",
          "alianza",
          "bisaseguros",
          "credinform",
          "fortalezaseg",
          "illimani",
          "msc",
          "vitalicia",
          "gestora"
        ]
      }
    },
    "newChanges": 0
  },
  "rates": {
    "source": "Banco Central de Bolivia - Información sobre el interés (tasas activas y pasivas efectivas)",
    "page": "https://www.bcb.gob.bo/?q=tasas_interes",
    "file": "https://www.bcb.gob.bo/webdocs/tasas_interes/PUBLICACION%202026%2011%2016%20TASAS%20ACT%20Y%20PAS.xlsx",
    "week": "Semana del 16 al 22 de noviembre de 2026",
    "reference": {
      "treMN": 3.78,
      "treME": 0.5,
      "vigencia": "01/11/2026 al 30/11/2026"
    },
    "byKey": {
      "NACIONAL DE BOLIVIA": {
        "act": {
          "BOB": [
            10.81,
            9.57,
            13.47,
            12.32,
            8.06
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.26,
            0.14,
            3.13,
            0,
            0,
            4.99,
            9.28,
            9,
            9.21
          ],
          "USD": [
            0.01,
            0.01,
            0,
            0,
            0,
            0,
            3.01,
            3.05,
            0
          ]
        }
      },
      "MERCANTIL SANTA CRUZ": {
        "act": {
          "BOB": [
            11.04,
            9.89,
            17.29,
            15.53,
            12.14
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            0.99,
            0.18,
            8.76,
            4.4,
            8.7,
            10.48,
            8.56,
            8.04,
            0
          ],
          "USD": [
            0,
            0.01,
            0,
            0,
            0,
            0.7,
            1,
            0,
            0
          ]
        }
      },
      "CRÉDITO DE BOLIVIA": {
        "act": {
          "BOB": [
            10.49,
            11.29,
            19.43,
            17.81,
            11.59
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            0.4,
            0.01,
            0,
            0,
            0,
            7.45,
            8.14,
            0,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "BISA": {
        "act": {
          "BOB": [
            11.96,
            12.13,
            20.36,
            17.9,
            19.03
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            3.17,
            0.18,
            0.4,
            0,
            3.55,
            4.63,
            0,
            0,
            0
          ],
          "USD": [
            0,
            0.01,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "UNIÓN": {
        "act": {
          "BOB": [
            10.46,
            12.21,
            14.56,
            18.88,
            9.39
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            0.15,
            0.08,
            0.11,
            0,
            5.58,
            5.57,
            8.2,
            9.09,
            8.72
          ],
          "USD": [
            0,
            0.01,
            0.01,
            0.4,
            0,
            0.6,
            0,
            0,
            0
          ]
        }
      },
      "ECONÓMICO": {
        "act": {
          "BOB": [
            10.14,
            13.37,
            18.42,
            16.6,
            14.26
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            0.78,
            0.06,
            8.12,
            7.71,
            6.78,
            9.43,
            9.52,
            8.85,
            0
          ],
          "USD": [
            0,
            0.01,
            0.01,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "GANADERO": {
        "act": {
          "BOB": [
            11.69,
            11.37,
            24.37,
            20.58,
            9.45
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            1.03,
            0.14,
            9.79,
            0,
            0,
            8.46,
            9.3,
            0,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0,
            0,
            1.5,
            0,
            0
          ]
        }
      },
      "SOLIDARIO": {
        "act": {
          "BOB": [
            0,
            21.15,
            21.57,
            26.17,
            24.1
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.47,
            4.58,
            0.29,
            6.51,
            7.97,
            8.32,
            7.55,
            0,
            0
          ],
          "USD": [
            0.01,
            0.01,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "FIE": {
        "act": {
          "BOB": [
            11.25,
            8.88,
            18.81,
            24.56,
            11.47
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            1.95,
            0.11,
            0.22,
            0,
            9.91,
            8.9,
            9.18,
            0,
            0
          ],
          "USD": [
            0,
            0.01,
            0.01,
            0,
            0.08,
            0.12,
            1.1,
            0,
            2.44
          ]
        }
      },
      "FORTALEZA": {
        "act": {
          "BOB": [
            10.43,
            13.56,
            18.8,
            19.01,
            17.68
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            4.46,
            0.11,
            4.85,
            0,
            7.71,
            10.37,
            10.72,
            10.98,
            0
          ],
          "USD": [
            0,
            0.02,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "PRODEM": {
        "act": {
          "BOB": [
            0,
            21.54,
            19.75,
            24.92,
            22.41
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.04,
            0.18,
            4.45,
            1.21,
            7.67,
            7.61,
            9.38,
            9.65,
            9.74
          ],
          "USD": [
            0.1,
            0.05,
            0.1,
            0,
            0,
            0.45,
            0,
            0.65,
            0
          ]
        }
      },
      "DE LA COMUNIDAD": {
        "act": {
          "BOB": [
            0,
            0,
            19.48,
            23.38,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            3.01,
            0.18,
            0,
            0,
            0,
            8.5,
            0,
            0,
            0
          ],
          "USD": [
            0.1,
            0,
            0,
            0,
            0,
            2.25,
            0,
            0,
            0
          ]
        }
      },
      "ECO FUTURO": {
        "act": {
          "BOB": [
            0,
            0,
            19.95,
            0,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.07,
            0.16,
            0.88,
            0,
            7.64,
            8.19,
            9.78,
            0,
            11.02
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "LA PRIMERA": {
        "act": {
          "BOB": [
            0,
            0,
            0,
            0,
            9.87
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            3.21,
            0.04,
            0,
            0,
            2.52,
            3.01,
            4.05,
            4.07,
            4.03
          ],
          "USD": [
            0,
            0.01,
            0,
            0,
            0.05,
            0,
            0,
            0,
            0
          ]
        }
      },
      "PROMOTORA": {
        "act": {
          "BOB": [
            0,
            0,
            0,
            13.28,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.02,
            0.2,
            0,
            0,
            6.83,
            8,
            9.18,
            9.92,
            10.25
          ],
          "USD": [
            0.05,
            0.1,
            0,
            0,
            0,
            0,
            1.1,
            0,
            0
          ]
        }
      },
      "JESÚS NAZARENO": {
        "act": {
          "BOB": [
            0,
            18.83,
            12.33,
            16.77,
            13.8
          ],
          "USD": [
            0,
            0,
            0,
            17.72,
            10.47
          ]
        },
        "pas": {
          "BOB": [
            2.02,
            0.55,
            0.93,
            0,
            2.52,
            8.28,
            7.41,
            8.09,
            0
          ],
          "USD": [
            0,
            0.02,
            0.01,
            0,
            0,
            0,
            0.3,
            0,
            0
          ]
        }
      },
      "SAN MARTÍN DE PORRES": {
        "act": {
          "BOB": [
            0,
            16.08,
            16.53,
            19.77,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.02,
            0.2,
            0,
            0,
            6.09,
            6.85,
            9.01,
            8.76,
            0
          ],
          "USD": [
            0,
            0.01,
            0,
            0,
            0.25,
            0.5,
            0.6,
            0,
            0
          ]
        }
      },
      "FÁTIMA": {
        "act": {
          "BOB": [
            0,
            12.96,
            0,
            14.03,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.02,
            0.5,
            0,
            2.52,
            4.04,
            5,
            8.43,
            0,
            0
          ],
          "USD": [
            0.3,
            0.1,
            0,
            0,
            1,
            0,
            2.19,
            0,
            0
          ]
        }
      },
      "LOYOLA": {
        "act": {
          "BOB": [
            0,
            0,
            12.01,
            19.53,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.02,
            1.51,
            0,
            0,
            0,
            10.39,
            8.11,
            0,
            0
          ],
          "USD": [
            0,
            0.5,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "IFD CRECER": {
        "act": {
          "BOB": [
            0,
            0,
            37.16,
            23.9,
            22.43
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.7,
            0.5,
            1,
            0,
            7.7,
            6.6,
            10.36,
            0,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0.3,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "IFD PROMUJER": {
        "act": {
          "BOB": [
            0,
            0,
            38.06,
            23,
            30.61
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.31,
            0.18,
            0,
            0,
            9.88,
            10.52,
            11.37,
            0,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "IFD DIACONÍA": {
        "act": {
          "BOB": [
            0,
            0,
            28.96,
            28.45,
            30.19
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.01,
            0.18,
            0.4,
            1.21,
            2.8,
            8.02,
            9.48,
            0,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "IFD IDEPRO": {
        "act": {
          "BOB": [
            0,
            0,
            30.03,
            33.53,
            24.97
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            0,
            0.6,
            0,
            6.87,
            7.74,
            0,
            10.73,
            12.63,
            0
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        }
      },
      "IFD CIDRE": {
        "act": {
          "BOB": [
            0,
            0,
            17.89,
            27.35,
            24.09
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0
          ]
        },
        "pas": {
          "BOB": [
            2.84,
            0.18,
            1,
            0,
            9.84,
            10.21,
            12.06,
            12.63,
            6.78
          ],
          "USD": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            3.44,
            0
          ]
        }
      }
    },
    "validFrom": "2026-11-16",
    "validTo": "2026-11-22"
  },
  "exchangeRate": {
    "value": 11.74,
    "vigencia": "del sábado 19 de diciembre de 2026 al lunes 21 de diciembre de 2026",
    "validFrom": "2026-12-19",
    "fetchedAt": "2026-12-19T07:23:50-04:00",
    "source": "Banco Central de Bolivia - Tipo de cambio oficial (TCO)",
    "url": "https://www.bcb.gob.bo/bcb_tco_publico_ultima_cotizacion.php"
  },
  "catalog": [
    {
      "id": "05367602d7",
      "entity": "bcp",
      "cat": "cuentas-ahorro",
      "name": "Cuentas",
      "url": "https://www.bcp.com.bo/CuentaAhorro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "5ce2ef5290",
      "entity": "bcp",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito",
      "url": "https://www.bcp.com.bo/Personas/TarjetaDeCredito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "fb016ed5ea",
      "entity": "bcp",
      "cat": "otros",
      "name": "Banca Pyme BCP",
      "url": "https://www.bcp.com.bo/Pymes",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "7e0009b45a",
      "entity": "bcp",
      "cat": "otros",
      "name": "Boletas de Garantía",
      "url": "https://www.bcp.com.bo/BoletasGarantia2/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "43250649c1",
      "entity": "bcp",
      "cat": "otros",
      "name": "Préstamos",
      "url": "https://www.bcp.com.bo/Microcredito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "30a8185c8b",
      "entity": "bcp",
      "cat": "cuentas-ahorro",
      "name": "Abre tu Cuenta de Ahorros",
      "url": "https://www.bcp.com.bo/AperturaCuentas3",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "d8e6a73a78",
      "entity": "bcp",
      "cat": "cuentas-ahorro",
      "name": "Abrir cuenta por la web",
      "url": "https://www.bcp.com.bo/AperturaCuentaAhorro/ProcesoApertura/Inicio",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "066f8728e8",
      "entity": "bcp",
      "cat": "tarjetas-credito",
      "name": "Tarjeta prepago",
      "url": "https://www.bcp.com.bo/TarjetaPrepago",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "833d20d1b6",
      "entity": "bcp",
      "cat": "cuentas-ahorro",
      "name": "Cuentas de Ahorro y Corriente",
      "url": "https://www.bcp.com.bo/Personas/AdministraTuDinero/CuentasCorrientes",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0287973f11",
      "entity": "bcp",
      "cat": "seguros-viaje",
      "name": "Programa Travel",
      "url": "https://www.bcp.com.bo/ProgramaTravel",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "8deae2d3b7",
      "entity": "bcp",
      "cat": "seguros-vida",
      "name": "Licitación Seguro de Desgravamen",
      "url": "https://www.bcp.com.bo/NuestroBanco/Desgravamen",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "06d3f40782",
      "entity": "bisa",
      "cat": "otros",
      "name": "BANCA EMPRESARIAL",
      "url": "https://www.bisa.com/pyme",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "51d2270f22",
      "entity": "bisa",
      "cat": "cuentas-ahorro",
      "name": "Ahorros",
      "url": "https://www.bisa.com/personas/ahorro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "ab29b2ba67",
      "entity": "bisa",
      "cat": "cuentas-ahorro",
      "name": "Cuentas de Ahorro",
      "url": "https://www.bisa.com/personas/cuentas-de-ahorro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "d71b04abb4",
      "entity": "bisa",
      "cat": "dpf",
      "name": "Depósito a Plazo Fijo",
      "url": "https://www.bisa.com/personas/deposito-a-plazo-fijo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "71feffbca3",
      "entity": "bisa",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Débito",
      "url": "https://www.bisa.com/personas/tarjetas/tarjeta-de-debito/bisa-efectiva",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "abe381d81a",
      "entity": "bisa",
      "cat": "tarjetas-credito",
      "name": "Tarjetas de Crédito",
      "url": "https://www.bisa.com/personas/tarjetas/tarjetas-de-credito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "958fbd4366",
      "entity": "bisa",
      "cat": "creditos-hipotecarios",
      "name": "Bisa Hogar",
      "url": "https://www.bisa.com/personas/credito-vivienda",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "5b1d420583",
      "entity": "bisa",
      "cat": "creditos-vehiculares",
      "name": "Bisa Auto",
      "url": "https://www.bisa.com/personas/credito-vehicular",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "8425228f87",
      "entity": "bisa",
      "cat": "prestamos-personales",
      "name": "Crédito Consumo",
      "url": "https://www.bisa.com/personas/creditos/credito-consumo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "88a490c916",
      "entity": "bisa",
      "cat": "seguros-vehiculares",
      "name": "Seguro Automotor",
      "url": "https://www.bisa.com/personas/seguro-automotor",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "5b695c04d5",
      "entity": "bisa",
      "cat": "tarjetas-credito",
      "name": "Seguro de Protección Tarjeta de Débito",
      "url": "https://www.bisa.com/personas/seguro-de-proteccion-de-tarjeta-de-debito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "70406d0562",
      "entity": "bisa",
      "cat": "tarjetas-credito",
      "name": "Seguro de Protección Tarjeta de Crédito",
      "url": "https://www.bisa.com/personas/seguro-de-proteccion-de-tarjeta-de-credito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "4d60de82e9",
      "entity": "bisa",
      "cat": "seguros-vida",
      "name": "Seguro de Desgravamen Hipotecario",
      "url": "https://www.bisa.com/personas/seguro-de-desgravamen-hipotecario",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "20acc964ef",
      "entity": "bisa",
      "cat": "seguros-vida",
      "name": "Seguro Vida en Grupo",
      "url": "https://www.bisa.com/personas/seguro-vida-grupo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "b06373adc7",
      "entity": "bisa",
      "cat": "seguros-salud",
      "name": "Salud Plus + Renta Hospitalaria",
      "url": "https://www.bisa.com/personas/seguro-salud-plus-renta-hospitalaria",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "6a4d23d15b",
      "entity": "bisa",
      "cat": "cuentas-ahorro",
      "name": "Ahorros",
      "url": "https://www.bisa.com/empresas/ahorro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "4a36a4322d",
      "entity": "bisa",
      "cat": "cuentas-ahorro",
      "name": "Ahorros",
      "url": "https://www.bisa.com/pyme/ahorro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "4e6a67dbe6",
      "entity": "bisa",
      "cat": "otros",
      "name": "Financiamiento",
      "url": "https://www.bisa.com/pyme/financiamiento",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "952cd43e0a",
      "entity": "bisa",
      "cat": "otros",
      "name": "Comercio Exterior",
      "url": "https://www.bisa.com/pyme/comercio-exterior",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "eece7f9cbd",
      "entity": "bisa",
      "cat": "otros",
      "name": "Servicios",
      "url": "https://www.bisa.com/pyme/servicios",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "1af5c3a73c",
      "entity": "bisa",
      "cat": "otros",
      "name": "Seguros",
      "url": "https://www.bisa.com/pyme/seguros",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "9d7f95c016",
      "entity": "bisa",
      "cat": "cuentas-ahorro",
      "name": "Ahorros",
      "url": "https://www.bisa.com/microfinanzas/ahorro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "b1e7552c35",
      "entity": "bisa",
      "cat": "cuentas-ahorro",
      "name": "Más información",
      "url": "https://www.bisa.com/personas/cuenta-de-ahorro/ahorro-plus",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "8a18706764",
      "entity": "bisa",
      "cat": "cuentas-ahorro",
      "name": "Abre tu Cuenta",
      "url": "https://www.bisa.com/online/nuevo-cliente/cuenta-de-ahorro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "33bbded9f8",
      "entity": "bisa",
      "cat": "creditos-vehiculares",
      "name": "Calcula tu Crédito BISA Auto",
      "url": "https://www.bisa.com/calculadora/credito-vehicular-bisa-auto",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "c4190dab92",
      "entity": "bisa",
      "cat": "creditos-hipotecarios",
      "name": "Calcula tu Crédito BISA Hogar",
      "url": "https://www.bisa.com/calculadora/credito-vivienda-bisa-hogar",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "b15df82469",
      "entity": "bisa",
      "cat": "prestamos-personales",
      "name": "Calcula tu Crédito de Consumo",
      "url": "https://www.bisa.com/calculadora/credito-consumo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "603fef9d3a",
      "entity": "bisa",
      "cat": "tarjetas-credito",
      "name": "Solicita tu Tarjeta de Crédito",
      "url": "https://www.bisa.com/calculadora/tarjetas-credito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "667d5f5ee5",
      "entity": "bisa",
      "cat": "seguros-vida",
      "name": "Licitaciones Seguros Colectivos: Seguro Desgravamen",
      "url": "https://www.bisa.com/licitaciones-seguros-colectivos",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "f6f72c52f1",
      "entity": "union",
      "cat": "otros",
      "name": "PYME",
      "url": "https://www.bancounion.com.bo/PyME/Index",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "7c8694b2e5",
      "entity": "union",
      "cat": "otros",
      "name": "MICROCR&#201;DITOS",
      "url": "https://www.bancounion.com.bo/Microcreditos/Index",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "cab5c05029",
      "entity": "union",
      "cat": "creditos-hipotecarios",
      "name": "Unicasa Vivienda Social",
      "url": "https://www.bancounion.com.bo/UnicasaViviendaSocial",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "20e4ca68b2",
      "entity": "union",
      "cat": "creditos-hipotecarios",
      "name": "MI REMESA MI CASA",
      "url": "https://www.bancounion.com.bo/Miremesa_micasa",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "a07f17801e",
      "entity": "union",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crdito",
      "url": "https://www.bancounion.com.bo/Personas/TarjetaDeCredito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "9454ea57f2",
      "entity": "union",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Dbito",
      "url": "https://www.bancounion.com.bo/Personas/TarjetaDebito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "826b0b8a64",
      "entity": "union",
      "cat": "cuentas-ahorro",
      "name": "Caja de Ahorro",
      "url": "https://www.bancounion.com.bo/Personas/CajaDeAhorro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "33f4388f36",
      "entity": "union",
      "cat": "cuentas-ahorro",
      "name": "Caja de Ahorro UNIPLUS",
      "url": "https://www.bancounion.com.bo/Personas/CajaDeAhorrUniplus",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "5e16a0007e",
      "entity": "union",
      "cat": "cuentas-ahorro",
      "name": "Caja de Ahorro Funcionario Pblico",
      "url": "https://www.bancounion.com.bo/Personas/CajaDeAhorroFunciPublico",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "50a0bd7a6c",
      "entity": "union",
      "cat": "dpf",
      "name": "Depsitos a plazo fijo",
      "url": "https://www.bancounion.com.bo/Personas/DepositosPlazoFijo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "103c092034",
      "entity": "union",
      "cat": "dpf",
      "name": "DPF Promocional",
      "url": "https://www.bancounion.com.bo/DpfPromocional",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e75797eae6",
      "entity": "union",
      "cat": "cuentas-ahorro",
      "name": "CAJA DE AHORRO FUTURO PLUS",
      "url": "https://www.bancounion.com.bo/FuturoPlus",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "497c49d4bb",
      "entity": "union",
      "cat": "cuentas-ahorro",
      "name": "CAJA DE AHORRO MINI PLUS",
      "url": "https://www.bancounion.com.bo/MiniPlus",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "d724008e29",
      "entity": "union",
      "cat": "cuentas-ahorro",
      "name": "CAJA DE AHORRO WOW",
      "url": "https://www.bancounion.com.bo/CajaAhorroWOW",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "2d86a199f1",
      "entity": "union",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crdito VISA Empresarial",
      "url": "https://www.bancounion.com.bo/Empresas/TarjetaCreditoVISAEmpresarial",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "bd71b14983",
      "entity": "union",
      "cat": "otros",
      "name": "Boletas de Garanta",
      "url": "https://www.bancounion.com.bo/Empresas/BoletaGarantia",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "3de9c09370",
      "entity": "union",
      "cat": "otros",
      "name": "Capital de Inversin",
      "url": "https://www.bancounion.com.bo/PyME/CapitalInversion",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "fb5563c775",
      "entity": "union",
      "cat": "otros",
      "name": "Capital de Operaciones",
      "url": "https://www.bancounion.com.bo/PyME/CapitalOperaciones",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "a2c057f41c",
      "entity": "union",
      "cat": "otros",
      "name": "Lnea de Crdito Pyme",
      "url": "https://www.bancounion.com.bo/PyME/LineaCredito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "fc25525694",
      "entity": "union",
      "cat": "otros",
      "name": "Descuentos en Letras",
      "url": "https://www.bancounion.com.bo/PyME/DescuentoLetras",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "6151b1c2f5",
      "entity": "union",
      "cat": "otros",
      "name": "Boletas de Garanta",
      "url": "https://www.bancounion.com.bo/PyME/BoletasGarantia",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "55ea5f1716",
      "entity": "union",
      "cat": "otros",
      "name": "Pyme Ganadero",
      "url": "https://www.bancounion.com.bo/PyME/PymeGanadero",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "7c6fd18591",
      "entity": "union",
      "cat": "otros",
      "name": "Crdito de Importacin",
      "url": "https://www.bancounion.com.bo/PyME/CreditoImportacion",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "adc14089b8",
      "entity": "union",
      "cat": "otros",
      "name": "Crdito de Exportacin",
      "url": "https://www.bancounion.com.bo/PyME/CreditoExportacion",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "db69f35496",
      "entity": "union",
      "cat": "otros",
      "name": "Avales Bancarios",
      "url": "https://www.bancounion.com.bo/PyME/AvalesBancarios",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "1ae0af96e4",
      "entity": "union",
      "cat": "otros",
      "name": "Microcrdito para Comercio y Servicios",
      "url": "https://www.bancounion.com.bo/Microcreditos/MicrocreditoComercioServ",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "a16a7110eb",
      "entity": "union",
      "cat": "otros",
      "name": "Microcrdito para el Sector Productivo y Agropecuario",
      "url": "https://www.bancounion.com.bo/Microcreditos/MicrocreditoProductivoAgro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0af2e9c106",
      "entity": "union",
      "cat": "prestamos-personales",
      "name": "Microcrdito para Libre Disponibilidad",
      "url": "https://www.bancounion.com.bo/Microcreditos/MicrocreditoLibreComercio",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "c44ede7839",
      "entity": "union",
      "cat": "creditos-hipotecarios",
      "name": "Microcrdito de Vivienda",
      "url": "https://www.bancounion.com.bo/Microcreditos/MicrocreditoVivienda",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "4328e59bb8",
      "entity": "union",
      "cat": "otros",
      "name": "Microcrdito de Fomento",
      "url": "https://www.bancounion.com.bo/Microcreditos/MicrocreditoFomento",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "12c7916bc6",
      "entity": "union",
      "cat": "otros",
      "name": "Seguro Pecuario",
      "url": "https://www.bancounion.com.bo/Microcreditos/SeguroPecuario",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "00443c1096",
      "entity": "union",
      "cat": "otros",
      "name": "CRDITO MICRO VERDE",
      "url": "https://www.bancounion.com.bo/MicrocreditoVerde",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "9965e62a89",
      "entity": "union",
      "cat": "soat",
      "name": "COMPRA TU SOAT CON YASTA Y GANA BS. 5",
      "url": "https://www.bancounion.com.bo/CompraSoatConYasta",
      "firstSeen": "2026-12-19",
      "baseline": false,
      "isNew": true
    },
    {
      "id": "13d29fa9f5",
      "entity": "union",
      "cat": "dpf",
      "name": "Calculadora DPF",
      "url": "https://www.bancounion.com.bo/CalculadoraDPF/Calculadora",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0a6672798d",
      "entity": "baneco",
      "cat": "creditos-hipotecarios",
      "name": "Plan Casa Propia",
      "url": "https://www.baneco.com.bo/credito-casa-propia",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "cc2fc16be9",
      "entity": "baneco",
      "cat": "creditos-vehiculares",
      "name": "Plan Auto Propio",
      "url": "https://www.baneco.com.bo/credito-vehiculo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "c6a061d81d",
      "entity": "baneco",
      "cat": "creditos-hipotecarios",
      "name": "Tu Primera Vivienda",
      "url": "https://www.baneco.com.bo/crvivienda",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "54635abe6f",
      "entity": "baneco",
      "cat": "prestamos-personales",
      "name": "Crédito de Consumo",
      "url": "https://www.baneco.com.bo/credito-consumo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "113be5e56b",
      "entity": "baneco",
      "cat": "creditos-vehiculares",
      "name": "Crédito Ecológico",
      "url": "https://www.baneco.com.bo/credito-ecologico-vehiculo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "79d183a8d9",
      "entity": "baneco",
      "cat": "prestamos-personales",
      "name": "Plan Asalariado Premium",
      "url": "https://www.baneco.com.bo/plan-asalariado-premium",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "9ce3df2ba4",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito VISA Internacional",
      "url": "https://www.baneco.com.bo/tarjeta-de-credito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "fef09f39de",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito VISA Oro",
      "url": "https://www.baneco.com.bo/tarjeta-de-credito-oro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "88b5531310",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito Platinum",
      "url": "https://www.baneco.com.bo/tarjeta-de-credito-platinum",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "d3b0fa30a0",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito TITANIUM",
      "url": "https://www.baneco.com.bo/titanium",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "fcaa013df5",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito TITANIUM PLUS",
      "url": "https://www.baneco.com.bo/titaniumplus",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "899ab00a6f",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "ASSIST CARD",
      "url": "https://www.baneco.com.bo/tarjeta-de-credito/assist-card",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "3b5e15c39d",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Programa de Acumulación de Puntos",
      "url": "https://www.baneco.com.bo/tarjeta-de-credito/programa-puntos",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "4d9560d833",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Beneficios con Comercios",
      "url": "https://www.baneco.com.bo/beneficios-tarjeta-credito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e876a86791",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Info útil para clientes",
      "url": "https://www.baneco.com.bo/tarjeta-de-credito/info-util",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "c4b465893b",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Débito",
      "url": "https://www.baneco.com.bo/tarjeta-debito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "916e6e1b82",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Débito Personalizada",
      "url": "https://www.baneco.com.bo/tarjeta-debito-personalizada",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "dcb6a41928",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Programa de Descuento",
      "url": "https://www.baneco.com.bo/programa-de-descuento-tarjeta-de-debito",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e9809460db",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta Prepago 360",
      "url": "https://www.baneco.com.bo/tarjeta-prepago-360",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "6c16bc57e6",
      "entity": "baneco",
      "cat": "tarjetas-credito",
      "name": "Tarjeta Prepago Compramundo Plus",
      "url": "https://www.baneco.com.bo/tcccompra",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "34e2aebc46",
      "entity": "baneco",
      "cat": "cuentas-ahorro",
      "name": "Caja de Ahorro Titanium",
      "url": "https://www.baneco.com.bo/caja-de-ahorro-titanium",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "5894544138",
      "entity": "baneco",
      "cat": "dpf",
      "name": "DPF",
      "url": "https://www.baneco.com.bo/dpf",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "6a091991c1",
      "entity": "baneco",
      "cat": "dpf",
      "name": "DPF Flexible",
      "url": "https://www.baneco.com.bo/dpf-flexible",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "9890e4a375",
      "entity": "baneco",
      "cat": "dpf",
      "name": "DPF Titanium Aura",
      "url": "https://www.baneco.com.bo/dpf-titanium-aura",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0d43ffdf09",
      "entity": "baneco",
      "cat": "dpf",
      "name": "DPF 180",
      "url": "https://www.baneco.com.bo/dpf180",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0e4685313d",
      "entity": "baneco",
      "cat": "dpf",
      "name": "DPF Bicentenario",
      "url": "https://www.baneco.com.bo/dpffijo",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "39e905aedd",
      "entity": "ganadero",
      "cat": "cuentas-ahorro",
      "name": "Ahorro",
      "url": "https://www.bg.com.bo/personas/ahorro/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "a372ee1b7b",
      "entity": "ganadero",
      "cat": "cuentas-ahorro",
      "name": "Caja de Ahorro GanaDoble",
      "url": "https://www.bg.com.bo/personas/ahorro/caja-de-ahorro/ganadoble/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "486bea92a3",
      "entity": "ganadero",
      "cat": "cuentas-ahorro",
      "name": "Caja de Ahorro GanaMás",
      "url": "https://www.bg.com.bo/personas/ahorro/caja-de-ahorro/ganamas/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e595a700db",
      "entity": "ganadero",
      "cat": "cuentas-ahorro",
      "name": "Cuenta Corriente",
      "url": "https://www.bg.com.bo/personas/ahorro/cuenta-corriente/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "993606e534",
      "entity": "ganadero",
      "cat": "dpf",
      "name": "Depósito a Plazo Fijo",
      "url": "https://www.bg.com.bo/personas/ahorro/caja-de-ahorro/deposito-plazo-fijo/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "2b1776919e",
      "entity": "ganadero",
      "cat": "cuentas-ahorro",
      "name": "Ahorro Inteligente",
      "url": "https://www.bg.com.bo/personas/ahorro/ahorro-inteligente/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "475742e279",
      "entity": "ganadero",
      "cat": "creditos-vehiculares",
      "name": "AutoMax",
      "url": "https://www.bg.com.bo/personas/financiamiento/auto/automax/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "5a7609b83a",
      "entity": "ganadero",
      "cat": "creditos-hipotecarios",
      "name": "Casa Propia",
      "url": "https://www.bg.com.bo/personas/financiamiento/casa/casa-propia/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "b5665867b5",
      "entity": "ganadero",
      "cat": "creditos-hipotecarios",
      "name": "Casa Propia para Residentes Bolivianos en el extranjero",
      "url": "https://www.bg.com.bo/personas/financiamiento/casa/casa-propia-residentes-bolivianos/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "ebc143aa99",
      "entity": "ganadero",
      "cat": "creditos-hipotecarios",
      "name": "Vivienda Social",
      "url": "https://www.bg.com.bo/personas/financiamiento/casa/vivienda-social/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "4418010d5f",
      "entity": "ganadero",
      "cat": "prestamos-personales",
      "name": "ConsuMax",
      "url": "https://www.bg.com.bo/personas/financiamiento/consumo/consumax/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "b68c2144d7",
      "entity": "ganadero",
      "cat": "prestamos-personales",
      "name": "ConsuMax Universitario",
      "url": "https://www.bg.com.bo/personas/financiamiento/consumo/consumax-universitario/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "b8ff1a4f0e",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito Farmacorp",
      "url": "https://www.bg.com.bo/personas/tarjetas/credito/visa-farmacorp/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "3ee8dee45b",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito Internacional",
      "url": "https://www.bg.com.bo/personas/tarjetas/credito/visa-internacional/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "76b673c367",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito Futuro",
      "url": "https://www.bg.com.bo/personas/tarjetas/credito/visa-futuro/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "8e14ccce7b",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito Mujer VIP",
      "url": "https://www.bg.com.bo/personas/tarjetas/credito/visa-mujer-vip/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "a039114ddf",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito Oro",
      "url": "https://www.bg.com.bo/personas/tarjetas/credito/visa-oro/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0381fac787",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito Diamond",
      "url": "https://www.bg.com.bo/personas/tarjetas/credito/visa-diamond/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e4f4e214c2",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito Infinite",
      "url": "https://www.bg.com.bo/personas/tarjetas/credito/visa-infinite/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "6e5aa1d5c2",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Débito",
      "url": "https://www.bg.com.bo/personas/tarjetas/debito/visa-debito/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e33455248f",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Tarjeta Prepagada",
      "url": "https://www.bg.com.bo/personas/tarjetas/debito/visa-prepago/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "19c9db1d7f",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Cambio de Divisas",
      "url": "https://www.bg.com.bo/personas/servicios/financieros/cambio-divisas/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "ab3ed94793",
      "entity": "ganadero",
      "cat": "seguros-vida",
      "name": "Seguro de Desgravamen",
      "url": "https://www.bg.com.bo/personas/seguros/vinculados/desgravamen/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "79bf8abfe1",
      "entity": "ganadero",
      "cat": "seguros-vehiculares",
      "name": "Seguro Automotor",
      "url": "https://www.bg.com.bo/personas/seguros/vinculados/automotor/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "cde3ac55b1",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Fraude Tarjeta de Crédito",
      "url": "https://www.bg.com.bo/personas/seguros/tarjetas/tarjeta-de-credito/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "578afcc028",
      "entity": "ganadero",
      "cat": "tarjetas-credito",
      "name": "Fraude Tarjeta de Débito",
      "url": "https://www.bg.com.bo/personas/seguros/tarjetas/tarjeta-de-debito/",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0c2f5a41d2",
      "entity": "bancosol",
      "cat": "cuentas-ahorro",
      "name": "¿Qué tipos de Cuentas de Ahorro ofrece BancoSol?",
      "url": "https://www.bancosol.com.bo/ahorros",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0b819aedb8",
      "entity": "bancosol",
      "cat": "cuentas-ahorro",
      "name": "Ver más",
      "url": "https://www.bancosol.com.bo/ahorros/campana-promocional-tu-esfuerzo-merece-mas",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "fbdb4191a2",
      "entity": "bancosol",
      "cat": "dpf",
      "name": "Ver más",
      "url": "https://www.bancosol.com.bo/ahorros/deposito-a-plazo-fijo-sol-festivo/?utm_source=web&amp;utm_medium=social&amp;utm_campaign=dpffestivo_traffic_web&amp;utm_id=dic",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "d9ab8a3a2a",
      "entity": "fortaleza",
      "cat": "otros",
      "name": "Para tu negocio",
      "url": "https://www.bancofortaleza.com.bo/para-tu-negocio-banca-pyme-y-micro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "33bdec00fc",
      "entity": "fortaleza",
      "cat": "cuentas-ahorro",
      "name": "Cuentas y Ahorros",
      "url": "https://www.bancofortaleza.com.bo//para-ti-banca-personas",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "b011c5f2d4",
      "entity": "fortaleza",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito",
      "url": "https://www.bancofortaleza.com.bo//para-tu-negocio-banca-pyme-y-micro",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "35f19fb13d",
      "entity": "fortaleza",
      "cat": "cuentas-ahorro",
      "name": "Cuentas y Ahorro",
      "url": "https://www.bancofortaleza.com.bo/para-empresas-banca-empresas",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "bcdeca44ec",
      "entity": "fortaleza",
      "cat": "tarjetas-credito",
      "name": "Tarjeta de Crédito",
      "url": "https://www.bancofortaleza.com.bo//para-empresas-banca-empresas",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "c1c7c57e11",
      "entity": "fortaleza",
      "cat": "dpf",
      "name": "Ver más",
      "url": "https://www.bancofortaleza.com.bo/dpf-vehiculo-ya",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "dadb143776",
      "entity": "fortaleza",
      "cat": "tarjetas-credito",
      "name": "Solicita tu tarjeta",
      "url": "https://www.bancofortaleza.com.bo/tarjeta-de-credito-internacional",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e136525eb7",
      "entity": "univida",
      "cat": "seguros-vida",
      "name": "Tu Seguro de Vida",
      "url": "https://www.univida.bo/index.php?mod=content&view=article&id=7",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "1840560c11",
      "entity": "univida",
      "cat": "seguros-vida",
      "name": "Tu Seguro de Desgravamen",
      "url": "https://www.univida.bo/index.php?mod=content&view=article&id=8",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "02c7f7595a",
      "entity": "univida",
      "cat": "soat",
      "name": "ADQUIERE TU SOAT 2025",
      "url": "https://www.univida.bo/ventas-soat?p=FS32GF",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "1251888f39",
      "entity": "lbc",
      "cat": "otros",
      "name": "Conocer detalles",
      "url": "https://www.lbc.bo/para-tu-empresa/profesionales-y-pymes",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "bae1c6325d",
      "entity": "lbc",
      "cat": "creditos-vehiculares",
      "name": "Moto",
      "url": "https://www.lbc.bo/productos-para-ti/motos/lbc-moto",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "95bddc2e07",
      "entity": "crediseguro",
      "cat": "seguros-vida",
      "name": "Consulta tu Seguro de Desgravamen Hipotecario",
      "url": "https://www.crediseguro.com.bo/certificados",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "5a8ae28ae0",
      "entity": "nacional",
      "cat": "seguros-vida",
      "name": "Vida Flexible Oro",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-de-vida-flexible-oro-bolivia",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "ca40774915",
      "entity": "nacional",
      "cat": "pensiones",
      "name": "Vida Jubilación",
      "url": "https://www.nacionalseguros.com.bo/vida-jubilacion",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "d716c9cae0",
      "entity": "nacional",
      "cat": "seguros-vida",
      "name": "Vida Devolución",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-vida-devoluci%C3%B3n",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "b619003065",
      "entity": "nacional",
      "cat": "seguros-vida",
      "name": "Vida 365",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-de-vida-365-bolivia",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "0610c9ea78",
      "entity": "nacional",
      "cat": "seguros-salud",
      "name": "Salud Total Adulto Mayor",
      "url": "https://www.nacionalseguros.com.bo/adulto-mayor",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "06b8cde463",
      "entity": "nacional",
      "cat": "seguros-salud",
      "name": "Salud Flexible",
      "url": "https://www.nacionalseguros.com.bo/productos/salud-flexible",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e45d7127c8",
      "entity": "nacional",
      "cat": "seguros-salud",
      "name": "Salud Flexible Mundial",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-de-salud-internacional",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "d35a6941a8",
      "entity": "nacional",
      "cat": "seguros-salud",
      "name": "Salud Global Plus",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-de-salud-global-plus",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "8fccda89eb",
      "entity": "nacional",
      "cat": "creditos-vehiculares",
      "name": "Autotal",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-de-vehiculos-autotal",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "59d4e63d66",
      "entity": "nacional",
      "cat": "seguros-vehiculares",
      "name": "Automotor Vital",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-automotor-vital",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "75ad8698e1",
      "entity": "nacional",
      "cat": "seguros-vehiculares",
      "name": "AutoMotor Pesado",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-vehiculos-pesados",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "c97ef87a46",
      "entity": "nacional",
      "cat": "seguros-vehiculares",
      "name": "Auto km",
      "url": "https://www.nacionalseguros.com.bo/landing-a/seguro-automotor-auto-x-km",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "dcd6b171df",
      "entity": "nacional",
      "cat": "seguros-vida",
      "name": "Desgravamen Hipotecario",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-de-desgravamen-hipotecario-bolivia",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "7fc6cab625",
      "entity": "nacional",
      "cat": "seguros-salud",
      "name": "Salud Flexible Corporativa",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-de-salud-flexible-corporativa",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "84d7d68a28",
      "entity": "nacional",
      "cat": "seguros-vida",
      "name": "Vida Grupo",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-de-vida-grupal",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "893d06f069",
      "entity": "nacional",
      "cat": "seguros-vehiculares",
      "name": "Automotor Corporativo",
      "url": "https://www.nacionalseguros.com.bo/productos/seguro-automotor-corporativo-y-vehiculos",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "7b5da8fea9",
      "entity": "nacional",
      "cat": "seguros-vehiculares",
      "name": "Automotor",
      "url": "https://tracksiniestro.nacionalseguros.com.bo/index.php?task=new",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "686216a106",
      "entity": "nacional",
      "cat": "seguros-salud",
      "name": "Salud",
      "url": "https://www.nacionalseguros.com.bo/cdn-cgi/l/email-protection",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "fdcb6e90a1",
      "entity": "nacional",
      "cat": "seguros-salud",
      "name": "Formulario de Salud",
      "url": "https://formulariosalud.nacionalseguros.com.bo/master_form",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "94c5fe48cc",
      "entity": "nacional",
      "cat": "creditos-vehiculares",
      "name": "Cotiza aquí",
      "url": "https://nacionalseguros.com.bo/landing-a/seguro-auto-x-km",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "f6dde0d137",
      "entity": "nacional",
      "cat": "seguros-vida",
      "name": "Certificado de Desgravamen",
      "url": "https://consultas.nacionalseguros.com.bo/Certificados/main.wgx",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    },
    {
      "id": "e5280a27fd",
      "entity": "nacional",
      "cat": "seguros-salud",
      "name": "Nacional Seguros Vida y Salud",
      "url": "https://www.nacionalseguros.com.bo/nacional-seguros-vida-y-salud",
      "firstSeen": "2026-12-16",
      "baseline": true,
      "isNew": false
    }
  ],
  "changes": [
    {
      "id": "p-9965e62a89",
      "type": "nuevo-producto",
      "entity": "union",
      "cat": "soat",
      "date": "2026-12-19",
      "url": "https://www.bancounion.com.bo/CompraSoatConYasta",
      "title": "Nuevo producto en Banco Unión: COMPRA TU SOAT CON YASTA Y GANA BS. 5",
      "text": "Detectado en su web oficial. Puedes solicitarlo desde TasaClara."
    }
  ]
};
  root.TC = root.TC || {};
  root.TC.data = root.TC.data || {};
  root.TC.data.live = live;
  if (typeof module !== 'undefined' && module.exports) module.exports = live;
})(typeof window !== 'undefined' ? window : globalThis);
