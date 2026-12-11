/* CATÁLOGO DE AUTOMÓVILES
   El campo valor indica el año del vehículo.
   Fotografías de Vauxford (Wikimedia Commons), CC BY-SA 4.0.
*/

const automoviles = [
    {
        id: 1,
        nombre: "SEAT Arosa 1.0",
        imagen: "img/2004_SEAT_Arosa_S_1.0_facelift_Front.jpg",
        descripcion: "Urbano de tres puertas y carrocería corta, fácil de aparcar en calles estrechas.",
        categoria: "Urbano",
        valor: 2004,
        extra: { combustible: "Gasolina", cilindradaLitros: 1 }
    },
    {
        id: 2,
        nombre: "Fiat Panda 4x4",
        imagen: "img/2005_Fiat_Panda_4X4_1.2_Front.jpg",
        descripcion: "Combina una carrocería urbana de cinco puertas con tracción a las cuatro ruedas.",
        categoria: "Urbano",
        valor: 2005,
        extra: { combustible: "Gasolina", cilindradaLitros: 1.2 }
    },
    {
        id: 3,
        nombre: "Volkswagen Golf S",
        imagen: "img/2011_Volkswagen_Golf_S_1.2_Front.jpg",
        descripcion: "Compacto con portón trasero y asientos abatibles que permiten ampliar el espacio de carga.",
        categoria: "Compacto",
        valor: 2011,
        extra: { combustible: "Gasolina", cilindradaLitros: 1.2 }
    },
    {
        id: 4,
        nombre: "SEAT León FR",
        imagen: "img/2013_SEAT_Leon_FR_Technology_TDi_2.0_Front.jpg",
        descripcion: "Sus faros angulosos y el paragolpes del acabado FR dan un aire deportivo a este compacto diésel.",
        categoria: "Compacto",
        valor: 2013,
        extra: { combustible: "Diésel", cilindradaLitros: 2 }
    },
    {
        id: 5,
        nombre: "Dacia Duster 1.5 dCi",
        imagen: "img/2015_Dacia_Duster_Laureate_DCI_4x2_1.5.jpg",
        descripcion: "SUV con barras de techo y carrocería elevada. Esta versión 4x2 lleva la tracción en las ruedas delanteras.",
        categoria: "SUV",
        valor: 2015,
        extra: { combustible: "Diésel", cilindradaLitros: 1.5 }
    },
    {
        id: 6,
        nombre: "Nissan Qashqai N-Connecta",
        imagen: "img/2017_Nissan_Qashqai_N-Connecta_DCi_1.5_facelift_Front.jpg",
        descripcion: "SUV de cinco puertas con una parrilla en forma de V y una posición de conducción elevada.",
        categoria: "SUV",
        valor: 2017,
        extra: { combustible: "Diésel", cilindradaLitros: 1.5 }
    },
    {
        id: 7,
        nombre: "Volvo V60 D3",
        imagen: "img/2018_Volvo_V60_Inscription_PRO_D3_Automatic_2.0.jpg",
        descripcion: "Familiar con cambio automático y un portón trasero amplio que facilita la carga del equipaje.",
        categoria: "Familiar",
        valor: 2018,
        extra: { combustible: "Diésel", cilindradaLitros: 2 }
    },
    {
        id: 8,
        nombre: "Škoda Octavia Combi",
        imagen: "img/2020_Skoda_Octavia_SE_L_First_Edition_TDi_Estate_2.0_Front.jpg",
        descripcion: "La carrocería Combi prolonga el techo hasta el portón y deja espacio para bultos altos en el maletero.",
        categoria: "Familiar",
        valor: 2020,
        extra: { combustible: "Diésel", cilindradaLitros: 2 }
    },
    {
        id: 9,
        nombre: "Mazda MX-5 1.8",
        imagen: "img/1996_Mazda_MX-5_1.8.jpg",
        descripcion: "Descapotable de dos plazas con tracción trasera y los faros escamoteables de la primera generación.",
        categoria: "Deportivo",
        valor: 1996,
        extra: { combustible: "Gasolina", cilindradaLitros: 1.8 }
    },
    {
        id: 10,
        nombre: "Audi TT 2.0",
        imagen: "img/2008_Audi_TT_FSi_2.0_Front.jpg",
        descripcion: "Deportivo de segunda generación con una silueta baja y pasos de rueda redondeados.",
        categoria: "Deportivo",
        valor: 2008,
        extra: { combustible: "Gasolina", cilindradaLitros: 2 }
    }
];