import { CarouselImage } from "../layout/AppCarousel";

export type Trip = {
  title: string;
  subtitle: string;
  images: CarouselImage[];
  date: string;
};

export const trips: Trip[] = [
  {
    title: "Città della Scienza",
    subtitle: "Esperimenti interattivi, laboratori scientifici e visita al Planetario.",
    images: [
      { src: "/assets/primary_photos/primary1.jpg", alt: "Laboratorio a Città della Scienza" },
      { src: "/assets/primary_photos/primary2.jpg", alt: "Attività scientifiche degli alunni" },
      { src: "/assets/primary_photos/primary3.jpg", alt: "Visita al Planetario" },
    ],
    date: "14 Mar 2027",
  },
  {
    title: "Fattoria Didattica",
    subtitle: "Una giornata all'aria aperta tra animali, orto e laboratorio del pane.",
    images: [
      {
        src: "/assets/kindergarten_photos/kindergarten1.jpg",
        alt: "Bambini alla fattoria didattica",
      },
      { src: "/assets/kindergarten_photos/kindergarten2.jpg", alt: "Attività nell'orto" },
      { src: "/assets/kindergarten_photos/kindergarten3.jpg", alt: "Laboratorio del pane" },
    ],
    date: "28 Mar 2027",
  },
  {
    title: "Reggia di Caserta",
    subtitle: "Alla scoperta del parco reale, delle fontane e del giardino inglese.",
    images: [
      { src: "/assets/school.jpg", alt: "Visita alla Reggia di Caserta" },
      { src: "/assets/school2.jpg", alt: "Parco reale di Caserta" },
      { src: "/assets/placeholder-hero-section.jpg", alt: "Giardino inglese" },
    ],
    date: "18 Apr 2027",
  },
  {
    title: "Museo Nazionale Ferroviario di Pietrarsa",
    subtitle: "Un viaggio nella storia dei treni tra locomotive storiche e laboratori creativi.",
    images: [
      { src: "/assets/primary_photos/primary2.jpg", alt: "Locomotive storiche a Pietrarsa" },
      { src: "/assets/primary_photos/primary3.jpg", alt: "Visita al museo ferroviario" },
      { src: "/assets/placeholder2-hero-section.jpg", alt: "Laboratorio creativo al museo" },
    ],
    date: "9 Mag 2027",
  },
  {
    title: "Orto Botanico di Napoli",
    subtitle: "Percorso sensoriale tra piante, fiori e natura per i più piccoli.",
    images: [
      { src: "/assets/nursery_photos/nursery1.jpg", alt: "Passeggiata all'Orto Botanico" },
      { src: "/assets/nursery_photos/nursery2.jpg", alt: "Percorso sensoriale tra le piante" },
      { src: "/assets/nursery_photos/nursery3.jpg", alt: "Alla scoperta dei fiori" },
    ],
    date: "22 Mag 2027",
  },
  {
    title: "Scavi di Pompei",
    subtitle: "Visita guidata a misura di bambino nella storia dell'antica Roma.",
    images: [
      { src: "/assets/school2.jpg", alt: "Visita guidata agli Scavi di Pompei" },
      { src: "/assets/school.jpg", alt: "Alla scoperta dell'antica Roma" },
      {
        src: "/assets/kindergarten_photos/kindergarten2.jpg",
        alt: "Attività didattica a Pompei",
      },
    ],
    date: "5 Giu 2027",
  },
];
