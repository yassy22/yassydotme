import type { IWork } from "./type";

export const musicStudy: NonNullable<IWork["study"]> = [
  {
    label: "De vraag",
    title: "Wat maakt een training geslaagd?",
    body: "We begonnen met muziek in gedeelde ruimtes. Via een mindmap kwamen we van kantoren bij fitnesscentra terecht. Daar kiezen veel sporters zelf waar ze naar luisteren. Wat hebben ze aan die muziek? En verandert dat wanneer ze buiten trainen?",
    note: "Voor Frank telt vooral het plezier dat hij aan sporten met muziek beleeft. Hoe goed hij presteert, vindt hij minder belangrijk.",
    screens: [{src: "/music-study/01-Home.png", caption: "De openingsvraag"}]
  },
  {
    label: "Onderzoek",
    title: "Binnen en buiten sporten we anders",
    body: "Met een enquête brachten we de luistergewoonten van sporters tussen 18 en 55 jaar in kaart. Tijdens interviews vroegen we wanneer ze hun oortjes indeden en wanneer ze die bewust thuis lieten. Op basis van hun verhalen maakten we twee fictieve persona’s.",
    screens: [
      {src: "/music-study/02-Problem.png", caption: "Afbakening van het onderzoek", position: "center"},
      {src: "/music-study/03-User-Group.png", caption: "De twee persona’s", position: "center 72%"}
    ]
  },
  {
    label: "Motivatie",
    title: "Nog één herhaling",
    body: "Binnen kijk je tijdens het sporten vaak naar dezelfde muur. Deelnemers vertelden hoe snel dezelfde beweging dan gaat vervelen. Eén deelnemer trainde een week met muziek en een week zonder. Ook in andere gesprekken hoorden we dat muziek het makkelijker maakte om vol te houden.",
    screens: [{src: "/music-study/06-Boost.png", caption: "Muziek, motivatie en ritme"}]
  },
  {
    label: "Concentratie",
    title: "Wanneer leidt muziek af?",
    body: "We lieten enkele deelnemers twee keer een geheugenspel spelen, één keer met muziek en één keer in stilte. Daarna spraken we over afleiding. Lucas vroeg zich af of hij in stilte kon beginnen en de muziek kon bewaren voor het zwaarste deel van zijn training. Het spel ging over aandacht. Over het effect op sportprestaties kunnen we daaruit geen conclusies trekken.",
    screens: [{src: "/music-study/07-Focus.png", caption: "Het concentratie-experiment"}]
  },
  {
    label: "Luistergewoonten",
    title: "85% van de respondenten gebruikte vooral oortjes tijdens het sporten",
    body: "Deelnemers wilden zich vrij kunnen bewegen. Buiten wilden sommigen ook het verkeer horen aankomen. Door de enquêtecijfers naast hun verhalen te zetten, konden we laten zien waarom dezelfde oortjes in de fitnesszaal handig zijn en op straat kunnen afleiden.",
    screens: [{src: "/music-study/08-Apparaten.png", caption: "Waarmee luisteren sporters?"}]
  },
  {
    label: "Informatieontwerp",
    title: "Drie manieren om het onderzoek te verkennen",
    body: "We deelden de website op in drie thema’s. Bij motivatie, concentratie en luisterapparaten brachten we telkens cijfers, illustraties en verhalen van deelnemers samen. Bezoekers kunnen beginnen bij de vraag die hen het meest aanspreekt en daarna onze aanpak of bronnen bekijken.",
    screens: [
      {src: "/music-study/05-Thema.png", caption: "Navigatie per thema", position: "bottom"},
      {src: "/music-study/04-Progressie.png", caption: "Het onderzoeksproces"}
    ]
  },
  {
    label: "Terugblik",
    title: "Hoe meet je sportplezier?",
    body: "Franks verhaal bleef ons bij. Een training kan leuker aanvoelen zonder dat je sneller loopt of langer volhoudt. In een vervolgonderzoek zouden we sporters na vergelijkbare trainingen afzonderlijk vragen naar hun plezier en de ervaren inspanning. Die antwoorden kunnen we dan naast hun prestaties leggen.",
    screens: [{src: "/music-study/09-Bronnen.png", caption: "Geraadpleegde bronnen"}]
  }
];
