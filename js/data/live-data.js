/* ARCHIVO GENERADO por scripts/update-data.js — no lo edites a mano.
 * Fuente de tasas: Banco Central de Bolivia, "Información sobre el interés" (tasas
 * efectivas promedio ponderadas reportadas por las entidades financieras).
 * Arreglos: act = [Empresarial, PYME, Microcrédito, Consumo, Vivienda]
 *           pas = [Caja de ahorro, DPF 30, 60, 90, 180, 360, 720, 1080, Mayor] (días)
 * Un 0 significa que la entidad no reportó operaciones esa semana. */
(function (root) {
  var live = {
    "generatedAt": "2026-12-04T17:20:00-04:00",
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
      "value": 12.07,
      "vigencia": "viernes 4 de diciembre de 2026",
      "source": "Banco Central de Bolivia - Tipo de cambio oficial (TCO)",
      "url": "https://www.bcb.gob.bo/bcb_tco_publico_ultima_cotizacion.php",
      "validFrom": "2026-12-04"
    },
    "catalog": [],
    "changes": []
  };
  root.TC = root.TC || {};
  root.TC.data = root.TC.data || {};
  root.TC.data.live = live;
  if (typeof module !== 'undefined' && module.exports) module.exports = live;
})(typeof window !== 'undefined' ? window : globalThis);
