// Datos del catálogo.
// Sustituid estos ejemplos por entre 20 y 30 elementos de vuestra temática,
// con los mismos campos.

const catalogo = [
      {
        id: 1,
        nombre: "SEAT Arosa 1.0",
        imagen: "img/2004_SEAT_Arosa_S_1.0_facelift_Front.jpg",
        descripcion: "Urbano de tres puertas y carrocería corta, fácil de aparcar en calles estrechas.",
        categoria: "Urbano",
        valor: 2004,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1
        }
    },
    {
        id: 2,
        nombre: "Fiat Panda 4x4",
        imagen: "img/2005_Fiat_Panda_4X4_1.2_Front.jpg",
        descripcion: "Combina una carrocería urbana de cinco puertas con tracción a las cuatro ruedas.",
        categoria: "Urbano",
        valor: 2005,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1.2
        }
    },
    {
        id: 3,
        nombre: "Volkswagen Golf S",
        imagen: "img/2011_Volkswagen_Golf_S_1.2_Front.jpg",
        descripcion: "Compacto con portón trasero y asientos abatibles que permiten ampliar el espacio de carga.",
        categoria: "Compacto",
        valor: 2011,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1.2
        }
    },
    {
        id: 4,
        nombre: "SEAT León FR",
        imagen: "img/2013_SEAT_Leon_FR_Technology_TDi_2.0_Front.jpg",
        descripcion: "Sus faros angulosos y el paragolpes del acabado FR dan un aire deportivo a este compacto diésel.",
        categoria: "Compacto",
        valor: 2013,
        extra: {
            combustible: "Diésel",
            cilindradaLitros: 2
        }
    },
    {
        id: 5,
        nombre: "Dacia Duster 1.5 dCi",
        imagen: "img/2015_Dacia_Duster_Laureate_DCI_4x2_1.5.jpg",
        descripcion: "SUV con barras de techo y carrocería elevada. Esta versión 4x2 lleva la tracción en las ruedas delanteras.",
        categoria: "SUV",
        valor: 2015,
        extra: {
            combustible: "Diésel",
            cilindradaLitros: 1.5
        }
    },
    {
        id: 6,
        nombre: "Nissan Qashqai N-Connecta",
        imagen: "img/2017_Nissan_Qashqai_N-Connecta_DCi_1.5_facelift_Front.jpg",
        descripcion: "SUV de cinco puertas con una parrilla en forma de V y una posición de conducción elevada.",
        categoria: "SUV",
        valor: 2017,
        extra: {
            combustible: "Diésel",
            cilindradaLitros: 1.5
        }
    },
    {
        id: 7,
        nombre: "Volvo V60 D3",
        imagen: "img/2018_Volvo_V60_Inscription_PRO_D3_Automatic_2.0.jpg",
        descripcion: "Familiar con cambio automático y un portón trasero amplio que facilita la carga del equipaje.",
        categoria: "Familiar",
        valor: 2018,
        extra: {
            combustible: "Diésel",
            cilindradaLitros: 2
        }
    },
    {
        id: 8,
        nombre: "Škoda Octavia Combi",
        imagen: "img/2020_Skoda_Octavia_SE_L_First_Edition_TDi_Estate_2.0_Front.jpg",
        descripcion: "La carrocería Combi prolonga el techo hasta el portón y deja espacio para bultos altos en el maletero.",
        categoria: "Familiar",
        valor: 2020,
        extra: {
            combustible: "Diésel",
            cilindradaLitros: 2
        }
    },
    {
        id: 9,
        nombre: "Mazda MX-5 1.8",
        imagen: "img/1996_Mazda_MX-5_1.8.jpg",
        descripcion: "Descapotable de dos plazas con tracción trasera y los faros escamoteables de la primera generación.",
        categoria: "Deportivo",
        valor: 1996,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1.8
        }
    },
    {
        id: 10,
        nombre: "Audi TT 2.0",
        imagen: "img/2008_Audi_TT_FSi_2.0_Front.jpg",
        descripcion: "Deportivo de segunda generación con una silueta baja y pasos de rueda redondeados.",
        categoria: "Deportivo",
        valor: 2008,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 2
        }
    },
    {
        id: 11,
        nombre: "Toyota Aygo Blue 1.0",
        imagen: "img/2010_Toyota_Aygo_Blue_1.0_Front.jpg",
        descripcion: "La carrocería corta facilita el aparcamiento y las puertas traseras dan acceso directo a la segunda fila.",
        categoria: "Urbano",
        valor: 2010,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1
        }
    },
    {
        id: 12,
        nombre: "Fiat 500 Lounge 1.2",
        imagen: "img/2016_Fiat_500_Lounge_1.2_Front.jpg",
        descripcion: "Urbano de tres puertas con faros redondos y detalles cromados inspirados en el Fiat 500 clásico.",
        categoria: "Urbano",
        valor: 2016,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1.2
        }
    },
    {
        id: 13,
        nombre: "Ford Focus 1.0 EcoBoost",
        imagen: "img/2016_Ford_Focus_Titanium_EcoBoost_facelift_1.0_Front.jpg",
        descripcion: "Compacto de cinco puertas con un motor turbo de tres cilindros y un litro de cilindrada.",
        categoria: "Compacto",
        valor: 2016,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1
        }
    },
    {
        id: 14,
        nombre: "Honda Civic Coupé 1.6 VTi",
        imagen: "img/1999_Honda_Civic_VTi_1.6.jpg",
        descripcion: "Este Civic de dos puertas combina un motor VTEC con un techo bajo y un alerón trasero.",
        categoria: "Compacto",
        valor: 1999,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1.6
        }
    },
    {
        id: 15,
        nombre: "SEAT Ateca 1.4 TSI",
        imagen: "img/2017_SEAT_Ateca_Xcellence_1.4_Front.jpg",
        descripcion: "SUV de cinco puertas con barras de techo, faros angulosos y llantas de dos tonos en el acabado Xcellence.",
        categoria: "SUV",
        valor: 2017,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 1.4
        }
    },
    {
        id: 16,
        nombre: "Hyundai Tucson 2.0 CRDi",
        imagen: "img/2018_Hyundai_Tucson_Premium_SE_CRDi_2WD_facelift_2.0_Front.jpg",
        descripcion: "La parrilla hexagonal y los faros alargados distinguen a este SUV diésel de tracción delantera.",
        categoria: "SUV",
        valor: 2018,
        extra: {
            combustible: "Diésel",
            cilindradaLitros: 2
        }
    },
    {
        id: 17,
        nombre: "Audi A4 Avant 2.0 TDI",
        imagen: "img/2018_Audi_A4_Avant_S_Line_TDi_S-A_2.0_Front.jpg",
        descripcion: "Familiar con barras de techo y un portón amplio. El acabado S line incorpora un paragolpes de diseño deportivo.",
        categoria: "Familiar",
        valor: 2018,
        extra: {
            combustible: "Diésel",
            cilindradaLitros: 2
        }
    },
    {
        id: 18,
        nombre: "Volkswagen Passat Alltrack",
        imagen: "img/2013_Volkswagen_Passat_Alltrack_TDi_BMT_4MOTION_2.0_Front.jpg",
        descripcion: "La tracción integral 4MOTION y la mayor altura libre al suelo facilitan el paso por pistas de tierra.",
        categoria: "Familiar",
        valor: 2013,
        extra: {
            combustible: "Diésel",
            cilindradaLitros: 2
        }
    },
    {
        id: 19,
        nombre: "Porsche Boxster 2.7",
        imagen: "img/2006_Porsche_Boxster_2.7_Front.jpg",
        descripcion: "Descapotable de dos plazas con capota de lona y un motor de seis cilindros situado detrás de los asientos.",
        categoria: "Deportivo",
        valor: 2006,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 2.7
        }
    },
    {
        id: 20,
        nombre: "Toyota GT86 2.0",
        imagen: "img/2017_Toyota_GT86_PRO_D-4S_2.0_Front.jpg",
        descripcion: "Coupé de tracción trasera con motor bóxer de dos litros, capó bajo y un alerón sobre la tapa del maletero.",
        categoria: "Deportivo",
        valor: 2017,
        extra: {
            combustible: "Gasolina",
            cilindradaLitros: 2
        }
    }
];
