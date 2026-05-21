{
    id: 0, // Identificador numérico único
    tag: "ETIQUETA SUPERIOR", 
    text: "Aquí se escribe el dilema periodístico que leerá el jugador.",
    choices: [
        {
            text: "Texto de la Opción A (Generalmente Sensacionalista)",
            stats: { comercial: +20, panico: +10, etica: -15 }, // Qué altera
            nextId: 1 // A qué ID de decisión salta después de hacer clic
        },
        {
            text: "Texto de la Opción B (Generalmente Ética)",
            stats: { comercial: -10, panico: -5, etica: +15 },
            nextId: 1 // Apunta al mismo ID para continuar la línea de tiempo
        }
    ]
}