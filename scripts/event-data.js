class EventDTO {
  constructor(data) {
    Object.assign(this, data);
    this.dateTime = new Date(data.dateTime);
    this.attendance = Object.freeze({ ...data.attendance });
    this.song = Object.freeze({ ...data.song });
    this.childhoodPhotos = Object.freeze([]);
    this.portraitPhotos = Object.freeze(data.portraitPhotos.map(photo => Object.freeze({ ...photo })));
    Object.freeze(this);
  }
}

window.EVENT_DATA = new EventDTO({
  name: "Adelin Krystal Moreno Gunera",
  displayName: "Adelin Krystal",
  dateTime: "2026-12-26T17:00:00-06:00",
  durationHours: 5,
  venue: "Iglesia Quien como Dios · Barrio San Miguel",
  reception: "Casa de habitación",
  location: Object.freeze({ latitude: 13.1186142, longitude: -86.9941864 }),
  attendance: {
    phone: "50432614539",
    allowedPartySizes: [1, 2, 4],
    message: "Hola, confirmo mi asistencia a la celebración de los 17 años de Adelin Krystal Moreno Gunera el sábado 26 de diciembre de 2026. ¡Gracias por la invitación!",
  },
  song: {
    title: "Give Me Everything (Stripped)",
    artist: "Música de la celebración",
    source: "assets/audio/Give Me Everything (Stripped).mp3",
  },
  portraitPhotos: [
    { src: "assets/images/WhatsApp Image 2026-12-15 at 5.56.26 PM (1).jpeg", alt: "Adelin con vestido elegante y flores", caption: "La protagonista de esta velada" },
    { src: "assets/images/IMG_0733.JPG.jpeg", alt: "Retrato en blanco y negro de Adelin frente a un espejo", caption: "Una nueva historia comienza" },
  ],
});
