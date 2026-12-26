import React, { useState, useMemo, useEffect } from 'react';
import {
  LayoutDashboard,
  Trophy,
  Users,
  ExternalLink,
  Calendar,
  MapPin,
  Clock,
  ArrowUpDown,
  Search,
  X,
  Goal,
  Footprints,
  Star,
  Shield,
  Filter,
  AlertTriangle,
  Crosshair,
  TrendingUp,
  TrendingDown,
  Minus,
  BarChart3,
  Sliders,
  FileText,
  CheckCircle2,
  Scale,
  Sparkles,
  Instagram,
  ClipboardCheck,
  Mic,
  Quote,
  Copy,
  RotateCcw,
} from 'lucide-react';

// ============================================================================
// 1. CAPA DE DATOS ESTRUCTURADOS (100% REALES · IMD SEVILLA & ONZEGOL)
// ============================================================================

const settingsData = {
  displayName: 'LOS TIOS FC',
  coachName: 'Antonio Mayo',
  division: 'IMD SEVILLA · FÚTBOL SALA (CET)',
  onzegolUrl: 'https://onzegol.com/e/los-tios',
  imdUrl: 'https://imd.sevilla.org/apps/jjddmm_resultados/#',
  instagramHandle: '@los_tios_fc',
  instagramUrl: 'https://www.instagram.com/los_tios_fc/',
  ourTeamId: 't1',
  totalMatchdays: 14,
};

// Publicaciones oficiales de Instagram para la pestaña Social (de más reciente a más antigua)
const instagramLatestPost =
  'https://www.instagram.com/p/DhJWS6ktyUE/?dmpr=MzZmZnQzeTd5ZnVx';

const instagramGalleryPosts = [
  'https://www.instagram.com/p/Dg7_bqlNw2x/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/p/DgVMsX7oWBX/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/p/DgTM28DtucZ/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/reel/DgFNaLzN_dg/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/p/DgCYqOwN2bf/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/reel/DfzSBN3t9lr/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/p/DfwLBwcNazL/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/p/DfcFoLfM2bx/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/reel/DfcC3Mhs88y/?utm_source=ig_embed&utm_campaign=loading',
];

// 8 equipos reales del grupo (nombre unificado exclusivamente como LOS TIOS FC)
const teamsData = [
  { id: 't1', name: 'LOS TIOS FC', shortName: 'LOS TIOS', isOurs: true, pnp: 0 },
  { id: 't2', name: 'LA BALOMPÉDICA', shortName: 'BALOMPÉDICA', isOurs: false, pnp: 0 },
  { id: 't3', name: 'LA ORDEN F. S.', shortName: 'LA ORDEN', isOurs: false, pnp: 0 },
  { id: 't4', name: 'BDP POST PARTIDO', shortName: 'BDP', isOurs: false, pnp: 0 },
  { id: 't5', name: 'GOAT F.C.', shortName: 'GOAT', isOurs: false, pnp: 1 },
  { id: 't6', name: 'BATMÓVIL F.C.', shortName: 'BATMÓVIL', isOurs: false, pnp: 0 },
  { id: 't7', name: 'DEPORTIVO DE TRIANA', shortName: 'TRIANA', isOurs: false, pnp: 0 },
  { id: 't8', name: 'ISS PRO 2027', shortName: 'ISS PRO', isOurs: false, pnp: 0 },
];

// Enlaces oficiales de Instagram por equipo
const teamInstagramLinks = {
  t1: {
    handle: '@los_tios_fc',
    url: 'https://www.instagram.com/los_tios_fc?avpt=eWdjcHh3ZHppampu',
  },
  t2: {
    handle: '@labalompedica',
    url: 'https://www.instagram.com/labalompedica?bqrl=MWsxanA5ZHh1amw0cQ==',
  },
  t3: {
    handle: '@laordenfs',
    url: 'https://www.instagram.com/laordenfs?fqnt=MW5rZmJkdW8yNjdydg==',
  },
  t5: {
    handle: '@goatfs_',
    url: 'https://www.instagram.com/goatfs_?fqnt=Nmh1aWphMTF3MWt3',
  },
  t6: {
    handle: '@batmovilfc',
    url: 'https://www.instagram.com/batmovilfc?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==',
  },
  t7: {
    handle: '@deportivo.triana',
    url: 'https://www.instagram.com/deportivo.triana?gwpx=MXFwMndmbDMzNjYzbA==',
  },
};

// 14 jornadas reales (J1-J6 con resultados disputados, J7-J14 calendario oficial)
const matchesData = [
  // Jornada 1
  { id: 'j1-triana-orden', matchday: 1, date: '08/11/2026', time: '12:00', homeId: 't7', awayId: 't3', homeGoals: 2, awayGoals: 3, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j1-goat-bdp', matchday: 1, date: '08/11/2026', time: '12:00', homeId: 't5', awayId: 't4', homeGoals: 5, awayGoals: 4, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j1-iss-tios', matchday: 1, date: '07/11/2026', time: '17:30', homeId: 't8', awayId: 't1', homeGoals: 0, awayGoals: 2, played: true, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'SABADO' },
  { id: 'j1-batmovil-balompedica', matchday: 1, date: '08/11/2026', time: '10:00', homeId: 't6', awayId: 't2', homeGoals: 2, awayGoals: 6, played: true, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'DOMINGO' },

  // Jornada 2
  { id: 'j2-orden-batmovil', matchday: 2, date: '15/11/2026', time: '10:00', homeId: 't3', awayId: 't6', homeGoals: 10, awayGoals: 1, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j2-bdp-triana', matchday: 2, date: '16/11/2026', time: '21:30', homeId: 't4', awayId: 't7', homeGoals: 5, awayGoals: 3, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'LUNES' },
  { id: 'j2-tios-goat', matchday: 2, date: '15/11/2026', time: '13:00', homeId: 't1', awayId: 't5', homeGoals: 3, awayGoals: 2, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'CC 2' },
  { id: 'j2-balompedica-iss', matchday: 2, date: '15/11/2026', time: '12:00', homeId: 't2', awayId: 't8', homeGoals: 4, awayGoals: 2, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },

  // Jornada 3
  { id: 'j3-goat-balompedica', matchday: 3, date: '22/11/2026', time: '12:00', homeId: 't5', awayId: 't2', homeGoals: 2, awayGoals: 4, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j3-batmovil-iss', matchday: 3, date: '22/11/2026', time: '09:00', homeId: 't6', awayId: 't8', homeGoals: 5, awayGoals: 1, played: true, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'DOMINGO' },
  { id: 'j3-triana-tios', matchday: 3, date: '22/11/2026', time: '12:00', homeId: 't7', awayId: 't1', homeGoals: 1, awayGoals: 2, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j3-orden-bdp', matchday: 3, date: '22/11/2026', time: '10:00', homeId: 't3', awayId: 't4', homeGoals: 1, awayGoals: 1, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },

  // Jornada 4
  { id: 'j4-balompedica-triana', matchday: 4, date: '29/11/2026', time: '12:00', homeId: 't2', awayId: 't7', homeGoals: 4, awayGoals: 4, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j4-tios-orden', matchday: 4, date: '29/11/2026', time: '11:00', homeId: 't1', awayId: 't3', homeGoals: 2, awayGoals: 2, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j4-iss-goat', matchday: 4, date: '28/11/2026', time: '18:30', homeId: 't8', awayId: 't5', homeGoals: 1, awayGoals: 7, played: true, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'SABADO' },
  { id: 'j4-bdp-batmovil', matchday: 4, date: '30/11/2026', time: '21:30', homeId: 't4', awayId: 't6', homeGoals: 2, awayGoals: 3, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'LUNES' },

  // Jornada 5
  { id: 'j5-orden-balompedica', matchday: 5, date: '13/12/2026', time: '10:00', homeId: 't3', awayId: 't2', homeGoals: 3, awayGoals: 3, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j5-triana-iss', matchday: 5, date: '13/12/2026', time: '12:00', homeId: 't7', awayId: 't8', homeGoals: 0, awayGoals: 1, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j5-batmovil-goat', matchday: 5, date: '13/12/2026', time: '09:00', homeId: 't6', awayId: 't5', homeGoals: 1, awayGoals: 12, played: true, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'DOMINGO' },
  { id: 'j5-bdp-tios', matchday: 5, date: '14/12/2026', time: '21:30', homeId: 't4', awayId: 't1', homeGoals: 4, awayGoals: 0, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'LUNES' },

  // Jornada 6
  { id: 'j6-batmovil-tios', matchday: 6, date: '20/12/2026', time: '10:00', homeId: 't6', awayId: 't1', homeGoals: 5, awayGoals: 2, played: true, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'DOMINGO' },
  { id: 'j6-iss-orden', matchday: 6, date: '19/12/2026', time: '18:00', homeId: 't8', awayId: 't3', homeGoals: 3, awayGoals: 5, played: true, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'SABADO' },
  { id: 'j6-goat-triana', matchday: 6, date: '-', time: '', homeId: 't5', awayId: 't7', homeGoals: 0, awayGoals: 3, played: true, postponed: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'SUSPENDIDO ART12 CC7 · No Presentado' },
  { id: 'j6-balompedica-bdp', matchday: 6, date: '17/12/2026', time: '21:00', homeId: 't2', awayId: 't4', homeGoals: 4, awayGoals: 2, played: true, venue: 'CD. VEGA DE TRIANA FS PISTA-3-CARRETERA MURO DEFENSA S/N', obs: 'JUEVES' },

  // Jornada 7
  { id: 'j7-bdp-iss', matchday: 7, date: '11/01/2027', time: '21:30', homeId: 't4', awayId: 't8', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'LUNES' },
  { id: 'j7-triana-batmovil', matchday: 7, date: '10/01/2027', time: '12:00', homeId: 't7', awayId: 't6', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j7-orden-goat', matchday: 7, date: '10/01/2027', time: '10:00', homeId: 't3', awayId: 't5', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j7-tios-balompedica', matchday: 7, date: '10/01/2027', time: '11:00', homeId: 't1', awayId: 't2', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },

  // Jornada 8
  { id: 'j8-orden-triana', matchday: 8, date: '17/01/2027', time: '10:00', homeId: 't3', awayId: 't7', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j8-bdp-goat', matchday: 8, date: '18/01/2027', time: '21:30', homeId: 't4', awayId: 't5', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'LUNES' },
  { id: 'j8-tios-iss', matchday: 8, date: '17/01/2027', time: '11:00', homeId: 't1', awayId: 't8', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j8-balompedica-batmovil', matchday: 8, date: '17/01/2027', time: '12:00', homeId: 't2', awayId: 't6', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },

  // Jornada 9
  { id: 'j9-batmovil-orden', matchday: 9, date: '24/01/2027', time: '09:00', homeId: 't6', awayId: 't3', homeGoals: null, awayGoals: null, played: false, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'DOMINGO' },
  { id: 'j9-triana-bdp', matchday: 9, date: '24/01/2027', time: '12:00', homeId: 't7', awayId: 't4', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j9-goat-tios', matchday: 9, date: '24/01/2027', time: '12:00', homeId: 't5', awayId: 't1', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j9-iss-balompedica', matchday: 9, date: '23/01/2027', time: '16:00', homeId: 't8', awayId: 't2', homeGoals: null, awayGoals: null, played: false, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'SABADO' },

  // Jornada 10
  { id: 'j10-balompedica-goat', matchday: 10, date: '07/02/2027', time: '12:00', homeId: 't2', awayId: 't5', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j10-iss-batmovil', matchday: 10, date: '06/02/2027', time: '16:00', homeId: 't8', awayId: 't6', homeGoals: null, awayGoals: null, played: false, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'SABADO' },
  { id: 'j10-tios-triana', matchday: 10, date: '07/02/2027', time: '11:00', homeId: 't1', awayId: 't7', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j10-bdp-orden', matchday: 10, date: '08/02/2027', time: '21:30', homeId: 't4', awayId: 't3', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'LUNES' },

  // Jornada 11
  { id: 'j11-triana-balompedica', matchday: 11, date: '14/02/2027', time: '12:00', homeId: 't7', awayId: 't2', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j11-orden-tios', matchday: 11, date: '14/02/2027', time: '10:00', homeId: 't3', awayId: 't1', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j11-goat-iss', matchday: 11, date: '14/02/2027', time: '12:00', homeId: 't5', awayId: 't8', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j11-batmovil-bdp', matchday: 11, date: '14/02/2027', time: '09:00', homeId: 't6', awayId: 't4', homeGoals: null, awayGoals: null, played: false, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'DOMINGO' },

  // Jornada 12
  { id: 'j12-balompedica-orden', matchday: 12, date: '21/02/2027', time: '12:00', homeId: 't2', awayId: 't3', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j12-iss-triana', matchday: 12, date: '21/02/2027', time: '10:00', homeId: 't8', awayId: 't7', homeGoals: null, awayGoals: null, played: false, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'DOMINGO' },
  { id: 'j12-goat-batmovil', matchday: 12, date: '21/02/2027', time: '12:00', homeId: 't5', awayId: 't6', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j12-tios-bdp', matchday: 12, date: '21/02/2027', time: '11:00', homeId: 't1', awayId: 't4', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },

  // Jornada 13
  { id: 'j13-tios-batmovil', matchday: 13, date: '07/03/2027', time: '11:00', homeId: 't1', awayId: 't6', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j13-orden-iss', matchday: 13, date: '07/03/2027', time: '10:00', homeId: 't3', awayId: 't8', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j13-triana-goat', matchday: 13, date: '07/03/2027', time: '12:00', homeId: 't7', awayId: 't5', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j13-bdp-balompedica', matchday: 13, date: '08/03/2027', time: '21:30', homeId: 't4', awayId: 't2', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'LUNES' },

  // Jornada 14
  { id: 'j14-iss-bdp', matchday: 14, date: '13/03/2027', time: '16:00', homeId: 't8', awayId: 't4', homeGoals: null, awayGoals: null, played: false, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'SABADO' },
  { id: 'j14-batmovil-triana', matchday: 14, date: '14/03/2027', time: '09:00', homeId: 't6', awayId: 't7', homeGoals: null, awayGoals: null, played: false, venue: 'CD. TIRO DE LINEA PABELLON-C/ LORA DEL RIO, S/N', obs: 'DOMINGO' },
  { id: 'j14-goat-orden', matchday: 14, date: '14/03/2027', time: '12:00', homeId: 't5', awayId: 't3', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-4-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
  { id: 'j14-balompedica-tios', matchday: 14, date: '14/03/2027', time: '12:00', homeId: 't2', awayId: 't1', homeGoals: null, awayGoals: null, played: false, venue: 'CD. VEGA DE TRIANA FS PISTA-1-CARRETERA MURO DEFENSA S/N', obs: 'DOMINGO' },
];
// 14 jugadores reales (fuente única de verdad: solo datos fijos del jugador;
// todas las estadísticas se calculan automáticamente desde playerMatchStatsData)
const rawPlayersData = [
  { id: 'p1', name: 'José', role: 'Portero', number: 31 },
  { id: 'p2', name: 'Esteban', role: 'Delantero', number: 14 },
  { id: 'p3', name: 'Antonio', role: 'Medio', number: 5 },
  { id: 'p4', name: 'Isra', role: 'Delantero', number: 10 },
  { id: 'p5', name: 'Héctor', role: 'Defensa', number: 24 },
  { id: 'p6', name: 'Javier', role: 'Medio', number: 4 },
  { id: 'p7', name: 'Alejandro', role: 'Defensa', number: 11 },
  { id: 'p8', name: 'Mario', role: 'Medio', number: 69 },
  { id: 'p9', name: 'David', role: 'Defensa', number: 16 },
  { id: 'p10', name: 'Raúl', role: 'Defensa', number: 7 },
  { id: 'p11', name: 'Rafa', role: 'Delantero', number: 9 },
  { id: 'p12', name: 'Iván', role: 'Portero', number: 1 },
  { id: 'p13', name: 'Silva', role: 'Medio' },
  { id: 'p14', name: 'Dani', role: 'Medio' },
];

// Mapa de imágenes de la plantilla
const squadImages = {
  p1: '/Jose.webp',
  p2: '/Esteban.webp',
  p3: '/Antonio.webp',
  p4: '/Isra.webp',
  p5: '/Hector.webp',
  p6: '/Javi.webp',
  p7: '/Alejandro.webp',
  p8: '/Mario.webp',
  p9: '/David.webp',
  p10: '/Raúl.webp',
  p11: '/Rafa.webp',
  p12: '/Ivan.webp',
  p13: '/Silva.webp',
  p14: '/Dani.webp',
  coach: '/Mister.webp',
};

const getPlayerImage = (playerId) => squadImages[playerId] || squadImages.p14;

// Enlaces oficiales de Instagram por jugador (Dani y el míster sin enlace)
const playerInstagramLinks = {
  p1: {
    handle: '@josee_ms31',
    url: 'https://www.instagram.com/josee_ms31/',
  },
  p2: {
    handle: '@estebandpm05',
    url: 'https://www.instagram.com/estebandpm05/',
  },
  p3: {
    handle: '@antonio.j.mayo',
    url: 'https://www.instagram.com/antonio.j.mayo/',
  },
  p4: {
    handle: '@israa__17_',
    url: 'https://www.instagram.com/israa__17_/',
  },
  p5: {
    handle: '@hectornf_',
    url: 'https://www.instagram.com/hectornf_/',
  },
  p6: {
    handle: '@javims.mp3',
    url: 'https://www.instagram.com/javims.mp3/',
  },
  p7: {
    handle: '@alegoomezz_',
    url: 'https://www.instagram.com/alegoomezz_/',
  },
  p8: {
    handle: '@mariomarhid',
    url: 'https://www.instagram.com/mariomarhid/',
  },
  p9: {
    handle: '@ddavidd_gs',
    url: 'https://www.instagram.com/ddavidd_gs/',
  },
  p10: {
    handle: '@raullberraqueroo_',
    url: 'https://www.instagram.com/raullberraqueroo_/',
  },
  p11: {
    handle: '@rafaguerreeroo',
    url: 'https://www.instagram.com/rafaguerreeroo/',
  },
  p12: {
    handle: '@berraqueroivan',
    url: 'https://www.instagram.com/berraqueroivan/',
  },
  p13: {
    handle: '@mario_silac',
    url: 'https://www.instagram.com/mario_silac/',
  },
};

const coachProfile = {
  id: 'coach',
  name: settingsData.coachName,
  role: 'Entrenador',
  isCoach: true,
};

// Estadísticas individuales por partido (J1-J6)
const playerMatchStatsData = {
  'j1-iss-tios': [
    { playerId: 'p1', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 4, conceded: 0 },
    { playerId: 'p2', goals: 0, assists: 1, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p3', goals: 1, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p4', goals: 1, assists: 0, mvp: true, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p5', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p6', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p7', goals: 0, assists: 0, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p8', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p9', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p10', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
  ],
  'j2-tios-goat': [
    { playerId: 'p1', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 4, conceded: 2 },
    { playerId: 'p2', goals: 1, assists: 1, mvp: true, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p3', goals: 1, assists: 0, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p4', goals: 1, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p5', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p6', goals: 0, assists: 0, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p7', goals: 0, assists: 0, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p8', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p10', goals: 0, assists: 1, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
  ],
  'j3-triana-tios': [
    { playerId: 'p1', goals: 0, assists: 0, mvp: true, yellow: 0, red: false, saves: 10, conceded: 1 },
    { playerId: 'p2', goals: 1, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p3', goals: 0, assists: 1, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p5', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p6', goals: 1, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p8', goals: 0, assists: 0, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p11', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
  ],
  'j4-tios-orden': [
    { playerId: 'p1', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 2 },
    { playerId: 'p2', goals: 0, assists: 0, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p3', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p4', goals: 2, assists: 0, mvp: true, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p5', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p6', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p8', goals: 0, assists: 0, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
  ],
  'j5-bdp-tios': [
    { playerId: 'p12', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 4 },
    { playerId: 'p2', goals: 0, assists: 0, mvp: false, yellow: 2, red: true, saves: 0, conceded: 0 },
    { playerId: 'p3', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p4', goals: 0, assists: 0, mvp: true, yellow: 1, red: false, saves: 0, conceded: 0 },
    { playerId: 'p6', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p7', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p8', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p11', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
  ],
  'j6-batmovil-tios': [
    { playerId: 'p1', goals: 0, assists: 0, mvp: true, yellow: 0, red: false, saves: 6, conceded: 5 },
    { playerId: 'p3', goals: 0, assists: 1, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p4', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p5', goals: 0, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p6', goals: 1, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p8', goals: 1, assists: 0, mvp: false, yellow: 0, red: false, saves: 0, conceded: 0 },
    { playerId: 'p11', goals: 0, assists: 0, mvp: false, yellow: 1, red: false, saves: 0, conceded: 0 },
  ],
};

// Fuente única de verdad: calcula automáticamente los totales de cada jugador desde las actas
const playersData = rawPlayersData.map((player) => {
  const entries = Object.values(playerMatchStatsData)
    .flat()
    .filter((entry) => entry.playerId === player.id);

  const pj = entries.length;
  const goals = entries.reduce((sum, e) => sum + (e.goals || 0), 0);
  const assists = entries.reduce((sum, e) => sum + (e.assists || 0), 0);
  const mvp = entries.reduce((sum, e) => sum + (e.mvp ? 1 : 0), 0);
  const yellowCards = entries.reduce((sum, e) => sum + (e.yellow || 0), 0);
  const redCards = entries.reduce((sum, e) => sum + (e.red ? 1 : 0), 0);
  const saves = entries.reduce((sum, e) => sum + (e.saves || 0), 0);
  const conceded = entries.reduce((sum, e) => sum + (e.conceded || 0), 0);

  return {
    ...player,
    pj,
    goals,
    assists,
    mvp,
    yellowCards,
    redCards,
    saves,
    conceded,
  };
});

// Informes PREPARTIDO archivados por matchId estable (nunca se sobrescriben)
const preMatchReportsData = {
  'j1-iss-tios': {
    matchId: 'j1-iss-tios',
    matchday: 1,
    generatedAt: '06/11/2026',
    status: 'PREPARTIDO',
    rivalId: 't8',
    rivalName: 'ISS PRO 2027',
    rivalPosBefore: null,
    rivalPtsBefore: 0,
    ourPosBefore: null,
    ourPtsBefore: 0,
    sampleNotice: 'Jornada 1: sin partidos previos disputados en esta competición.',
    probabilities: { win: 34, draw: 32, loss: 34 },
    expectedGoals: { home: 1.5, away: 1.5 },
    keyContext: 'Estreno liguero en el Pabellón CD Tiro de Línea.',
  },
  'j2-tios-goat': {
    matchId: 'j2-tios-goat',
    matchday: 2,
    generatedAt: '13/11/2026',
    status: 'PREPARTIDO',
    rivalId: 't5',
    rivalName: 'GOAT F.C.',
    rivalPosBefore: 2,
    rivalPtsBefore: 3,
    ourPosBefore: 3,
    ourPtsBefore: 3,
    sampleNotice: 'Muestra pequeña (1 jornada disputada). Estimación orientativa.',
    probabilities: { win: 46, draw: 24, loss: 30 },
    expectedGoals: { home: 2.3, away: 2.1 },
    keyContext: 'GOAT F.C. ganó 5-4 a BDP Post Partido en J1; LOS TIOS FC venció 0-2 a ISS Pro 2027.',
  },
  'j3-triana-tios': {
    matchId: 'j3-triana-tios',
    matchday: 3,
    generatedAt: '20/11/2026',
    status: 'PREPARTIDO',
    rivalId: 't7',
    rivalName: 'DEPORTIVO DE TRIANA',
    rivalPosBefore: 6,
    rivalPtsBefore: 0,
    ourPosBefore: 2,
    ourPtsBefore: 6,
    sampleNotice: 'Muestra pequeña (2 jornadas disputadas). Estimación orientativa.',
    probabilities: { win: 56, draw: 21, loss: 23 },
    expectedGoals: { home: 1.9, away: 2.5 },
    keyContext: 'DEPORTIVO DE TRIANA encajó 8 goles en 2 partidos. LOS TIOS FC suma 6 pts (5 TF, 2 TC).',
  },
  'j4-tios-orden': {
    matchId: 'j4-tios-orden',
    matchday: 4,
    generatedAt: '26/11/2026',
    status: 'PREPARTIDO',
    rivalId: 't3',
    rivalName: 'LA ORDEN F. S.',
    rivalPosBefore: 3,
    rivalPtsBefore: 7,
    ourPosBefore: 2,
    ourPtsBefore: 9,
    sampleNotice: 'Muestra reducida (3 jornadas disputadas por equipo). Probabilidades y xG orientativos.',
    probabilities: { win: 44, draw: 25, loss: 31 },
    expectedGoals: { home: 2.6, away: 2.8 },
    keyContext: 'Duelo directo en la zona alta: LOS TIOS FC (9 pts, 7 TF, 3 TC) ante LA ORDEN F. S. (7 pts, 14 TF, 4 TC).',
  },
  'j5-bdp-tios': {
    matchId: 'j5-bdp-tios',
    matchday: 5,
    generatedAt: '13/12/2026',
    status: 'PREPARTIDO',
    rivalId: 't4',
    rivalName: 'BDP POST PARTIDO',
    rivalPosBefore: 6,
    rivalPtsBefore: 4,
    ourPosBefore: 2,
    ourPtsBefore: 10,
    sampleNotice: 'Muestra reducida (4 jornadas disputadas por equipo). Probabilidades y xG orientativos.',
    probabilities: { win: 54, draw: 23, loss: 23 },
    expectedGoals: { home: 1.9, away: 2.7 },
    keyContext: 'LOS TIOS FC (10 pts, 9 TF, 5 TC) visita a BDP POST PARTIDO (4 pts, 12 TF, 12 TC) en la Pista 4 de Vega de Triana.',
  },
  'j6-batmovil-tios': {
    matchId: 'j6-batmovil-tios',
    matchday: 6,
    generatedAt: '19/12/2026',
    status: 'PREPARTIDO',
    rivalId: 't6',
    rivalName: 'BATMÓVIL F.C.',
    rivalPosBefore: null,
    rivalPtsBefore: 6,
    ourPosBefore: null,
    ourPtsBefore: 10,
    sampleNotice: 'Muestra reducida (6 jornadas disputadas). Estimación orientativa.',
    probabilities: { win: 50, draw: 24, loss: 26 },
    expectedGoals: { home: 2.3, away: 4 },
    keyContext: 'Ritmo actual: 2.00 pts/PJ de LOS TIOS FC frente a 1.20 pts/PJ de BATMÓVIL F.C..',
  },
};

// ============================================================================
// 🔒 SECCIÓN PROTEGIDA: POSTPARTIDO Y AUDIOS DEL MÍSTER (ANTONIO MAYO)
// No sobrescribir ni vaciar este objeto al hacer cambios en otras secciones.
// ============================================================================
const postMatchReportsData = {
  'j1-iss-tios': {
    matchId: 'j1-iss-tios',
    matchday: 1,
    recordedAt: '08/11/2026',
    finalScore: { home: 0, away: 2 },
    mvpStatus: 'Decidido: Isra',
    standingsConsequence: 'LOS TIOS FC inicia la liga con 3 puntos y 0 tantos encajados.',
    automaticConclusion:
      'Victoria justa y muy trabajada en el debut (0-2) ante un rival fuerte y bien organizado en bloque bajo, sostenida en el orden defensivo, los cuatro cambios de jugadores de campo, la elasticidad entre bloque bajo y presión alta, y el disparo desde tres cuartos.',
    chronicle:
      'Estreno liguero de LOS TIOS FC en el Pabellón CD Tiro de Línea con triunfo por 0-2 ante ISS PRO 2027 (goles de Isra y Antonio, con asistencia de Esteban). Tal como analizó el entrenador Antonio Mayo tras el encuentro, el partido planteó la complicación de llevar el peso del ataque frente a un rival bien organizado, con gente fuerte y corto de banquillo que defendió en bloque bajo —el escenario que más cuesta al equipo al necesitar mayor consistencia y fluidez en el manejo del balón—. Pese a la falta de acierto puntual y a una gran intervención del guardameta local, el equipo aplicó la consigna de acabar jugada y disparar desde tres cuartos sin pensarlo. Atrás, el bloque trabajó muy organizado y agrupado, concediendo pocos disparos para que José resolviera con soltura sus cuatro intervenciones sin especial dificultad, con el único temor de que pescaran algún balón suelto en los minutos finales sin tiempo para reaccionar. Además, el equipo mostró mucha elasticidad para intercalar en los momentos indicados el bloque bajo con la presión alta —cogiendo muy bien el uno contra uno tras las órdenes desde la banda para impedir al rival dar dos pases, y reorganizándose rápido en bloque bajo cuando superaban tres cuartos— y versatilidad con el balón en juego mediante salidas sobre un costado, aclarados a Isra y balones largos hacia el pívot, quedando el balón parado (falta frontal y córneres resueltos de forma inocente) como principal margen de mejora.',
    tacticalNotes: [
      'Acabar jugada y tirar desde tres cuartos sin pensarlo ante defensas cerradas en bloque bajo, donde se necesita más consistencia y fluidez en el manejo del balón.',
      'Solidez y organización defensiva atrás: bloque muy agrupado concediendo pocos disparos y solvencia de José bajo palos.',
      'Elasticidad táctica: alternancia medida entre bloque bajo y presión alta con gran ajuste en el uno contra uno para impedir al rival dar dos pases, y rápida reorganización atrás si superaban tres cuartos.',
      'Versatilidad con el balón en juego: salida sobre un costado, aclarados a Isra y balón largo hacia el pívot, respaldado por cuatro cambios de jugadores de campo.',
      'Campo de mejora señalado por Antonio Mayo: ser más sofisticados y trabajar jugadas preparadas a balón parado (falta frontal y córneres).',
    ],
    misterBoard: {
      coach: 'Antonio Mayo',
      headline:
        '«Si somos fuertes atrás y aprovechamos lo que tengamos alante, podemos ganar todos los partidos o por lo menos disputar el campeonato»',
      quotes: [
        '«Trabajamos muy bien, muy bien organizados, muy bien agrupados atrás; concedimos pocos disparos y José lo paró todo con bastante soltura.»',
        '«Tuvimos mucha elasticidad: supimos en los momentos indicados intercalar el bloque bajo con la presión alta, cogíais muy bien el uno contra uno y para nada conseguían dar dos pases.»',
        '«Por ponerle un campo de mejora, el balón parado: tuvimos una falta frontal y muchos córneres que resolvimos de una manera muy inocente; tenemos que ser un poquito más sofisticados.»',
        '«Lo que estamos trabajando con el balón en juego —salida sobre un costado, aclarados a Isra y balón más largo hacia el pívot— lo hemos hecho muy bien y hemos conseguido ser bastante versátiles.»',
      ],
      keyTakeaways: [
        'Acabar jugada y disparar desde tres cuartos sin pensarlo ante rivales cerrados en bloque bajo.',
        'Elasticidad táctica: alternar presión alta con ajuste rápido al uno contra uno y repliegue ordenado al bloque bajo.',
        'Solidez defensiva como base y aprovechamiento arriba (juego de pívot y remate de Esteban, acierto de las alas, magia de Isra y disparos de Ale o Raúl).',
        'Contar con banquillo (cuatro cambios de jugadores de campo) para sostener el ritmo en una liga muy pareja.',
        'Trabajar jugadas más sofisticadas a balón parado (córneres y faltas frontales).',
      ],
    },
  },
  'j2-tios-goat': {
    matchId: 'j2-tios-goat',
    matchday: 2,
    recordedAt: '15/11/2026',
    finalScore: { home: 3, away: 2 },
    mvpStatus: 'Decidido: Esteban',
    standingsConsequence: 'LOS TIOS FC alcanza 6 puntos (2/2 victorias).',
    automaticConclusion:
      'Victoria muy disputada (3-2) sacada adelante sin un juego vistoso gracias a la reacción, la fe, la lucha, la confianza y el último gran chicharrazo de Isra, aprendiendo a ganar también a base de empuje.',
    chronicle:
      'Segunda victoria consecutiva de LOS TIOS FC en la Pista 4 de Vega de Triana (3-2 frente a GOAT F.C., con goles de Esteban, Antonio e Isra, asistencias de Esteban y Raúl, y cuatro paradas de José). Según valoró el entrenador Antonio Mayo, no fue un buen encuentro en cuanto a juego en sí mismo frente a un rival que apenas generó ocasiones y en el que únicamente destacaba por su juego con los pies su dorsal 11 junto a algunos jugadores que sabían moverse. El equipo arrancó bien con presión alta, mordiendo, rebañando balones, generando oportunidades y adelantándose en el marcador, pero el empate visitante al coger al equipo desprevenido o mal cobijado provocó dudas y desconfianza, llevando a jugar muy desordenados y a perseguir marcas individuales en lugar de moverse de forma coral en bloque bajo. Pese a no hacer un partido vistoso, el equipo reaccionó con fe, lucha y confianza: buscó el espacio, mordió arriba, recurrió al juego de cinco —con el que metió miedo al rival más allá del movimiento de balón—, se encerró bien atrás en el tramo final y decidió el duelo por eficacia y por el último gran chicharrazo de Isra.',
    tacticalNotes: [
      'Arranque positivo con presión alta mordiendo y rebañando balones, pero pérdida de orden tras el 1-1 al encajar desprevenidos.',
      'Autocrítica de Antonio Mayo: el equipo está cómodo en bloque bajo cubriendo su zona y moviéndose de manera coral, no persiguiendo marcas individuales.',
      'Reacción competitiva sin juego vistoso: fe, lucha, confianza, búsqueda del espacio y eficacia culminada con el último gran chicharrazo de Isra.',
      'Uso del juego de cinco para intimidar al rival y buen cierre defensivo atrás en los minutos finales.',
      'Reflexión táctica del míster: valorar en futuros partidos si salir mordiendo desde el inicio o arrancar más ordenados y equilibrados para reducir el desgaste físico y psicológico.',
    ],
    misterBoard: {
      coach: 'Antonio Mayo',
      headline:
        '«Esta vez nos ha tocado jugar mal y ganar; lo importante es que estamos aprendiendo a ganar o bien jugando o bien a base de empuje»',
      quotes: [
        '«No me ha gustado el partido que hemos hecho en cuanto a juego en sí mismo; hemos jugado muy desordenados, sobre todo a raíz del uno a uno.»',
        '«Donde estamos cómodos es en el bloque bajo y cubriendo bien nuestra zona; ahí somos muy difíciles, moviéndonos de manera coral y no persiguiendo marcas.»',
        '«La parte que sí me ha gustado ha sido la reacción, la fe y la confianza; hemos sido eficaces gracias a la lucha, a los aciertos y al último gran chicharrazos de Isra.»',
        '«Todos los partidos van a ser así, con pocas diferencias, muy disputados y competidos hasta el último minuto; difícilmente vamos a tener partidos cómodos.»',
      ],
      keyTakeaways: [
        'Mantener el orden coral en bloque bajo tras encajar gol, evitando perseguir marcas individuales.',
        'Fe, lucha y eficacia competitiva para sacar adelante partidos cerrados incluso sin juego vistoso.',
        'Uso puntual del juego de cinco para intimidar al rival y capacidad para encerrarse bien atrás al final.',
        'Valorar en próximos encuentros si salir mordiendo desde el inicio o arrancar más ordenados y equilibrados para dosificar piernas y desgaste psicológico.',
      ],
    },
  },
  'j3-triana-tios': {
    matchId: 'j3-triana-tios',
    matchday: 3,
    recordedAt: '22/11/2026',
    finalScore: { home: 1, away: 2 },
    mvpStatus: 'Decidido: José',
    standingsConsequence: 'LOS TIOS FC suma 9 puntos (3/3 victorias, +4 DG).',
    automaticConclusion:
      'Tercer triunfo consecutivo (1-2) en un partido trabajado atrás con recursos limitados pero suficientes, en el que fue clave igualar antes del descanso con gol de Esteban para activar el plan B, con Héctor contundente en el cierre y José decisivo como MVP.',
    chronicle:
      'LOS TIOS FC sumó su tercera victoria consecutiva (1-2 frente a DEPORTIVO DE TRIANA, tantos de Javier y Esteban con asistencia de Antonio) en un encuentro desarrollado exactamente como había previsto el míster Antonio Mayo: ante chavales con mucho potencial y movilidad que buscaban el lado débil con facilidad pero todavía por trabajar y propensos a desordenarse, y afrontado por el equipo con recursos limitados pero suficientes. Tras adelantarse el conjunto local —lo que generó inquietud por las limitaciones en las fórmulas de juego para alcanzar la portería contraria—, resultó determinante el gol de Esteban en la primera parte para marcharse al descanso en empate, dosificar los pulmones y poner en marcha el plan B en la reanudación. Aunque el rival logró superar la presión en salida de balón más de lo esperado, el equipo aprovechó sus oportunidades y en la segunda parte estuvo absolutamente serio atrás, sosteniendo el trabajo colectivo y solidario en el repliegue con un partido superserio y supercontundente de Héctor en el cierre, las diez paradas decisivas de José bajo palos (MVP tal como había anticipado el entrenador) y una gran versatilidad posicional con Antonio y Esteban actuando en tres posiciones y Rafa tanto de ala como de pívot.',
    tacticalNotes: [
      'Plan de partido cumplido: trabajarlo mucho atrás con recursos limitados pero suficientes ante un rival con movilidad que buscaba el lado débil con facilidad.',
      'Punto de inflexión: el gol de Esteban en la primera parte permitió llegar en empate al descanso, dosificar pulmones y activar el plan B en la segunda mitad.',
      'Segunda parte absolutamente seria atrás: trabajo colectivo y solidario en la vuelta atrás, partido superserio y contundente de Héctor en el cierre y recital de José (MVP con 10 paradas).',
      'Versatilidad posicional en pista: Antonio jugó en tres posiciones, Esteban en tres posiciones y Rafa se desempeñó tanto de ala como de pívot.',
    ],
    misterBoard: {
      coach: 'Antonio Mayo',
      headline:
        '«Tenía claro que hoy era el partido de trabajarlo mucho atrás, de que Jose nos sacara de los apuros y fuera el MVP, y así ha sido»',
      quotes: [
        '«Fue clave el gol de Esteban en la primera parte para irnos en empate, dosificar los pulmones y poner en marcha el plan B en la segunda parte.»',
        '«En la segunda parte hemos estado absolutamente serios atrás y, en las que se nos han podido ir, ahí Jose ha resuelto.»',
        '«Destaco el trabajo colectivo y solidario en la vuelta atrás para resistir sus ataques, y a Héctor, que ha hecho un partido superserio y supercontundente en el cierre.»',
        '«Hemos sido muy versátiles en muchas posiciones: Antonio ha jugado en tres posiciones, Esteban igual, y Rafa tanto de ala como de pívot.»',
      ],
      keyTakeaways: [
        'Trabajo colectivo y solidario en el repliegue para frenar a un rival con mucha movilidad que buscaba el lado débil.',
        'Solidez defensiva en la segunda mitad liderada por Héctor en el cierre y recital de José bajo palos (MVP con 10 paradas).',
        'Gestión de tiempos y plan B tras igualar antes del descanso con el tanto de Esteban.',
        'Polivalencia de la plantilla para adaptarse a múltiples demarcaciones (Antonio, Esteban y Rafa) ante recursos limitados.',
      ],
    },
  },
  'j4-tios-orden': {
    matchId: 'j4-tios-orden',
    matchday: 4,
    recordedAt: '29/11/2026',
    finalScore: { home: 2, away: 2 },
    mvpStatus: 'Decidido: Isra',
    standingsConsequence: 'LOS TIOS FC mantiene el invicto y alcanza 10 puntos (3V, 1E, 0D, +4 DG).',
    automaticConclusion:
      'Buen empate (2-2) ante un rival directo de la zona alta (3º clasificado) pese a acudir con siete jugadores y dos relevos y con Esteban y Antonio mermados, sostenido en un gran orden defensivo, Héctor infranqueable, Javi muy sacrificado y dos jugadas individuales de Isra.',
    chronicle:
      'Valioso empate (2-2 frente a LA ORDEN F. S., terceros en la clasificación) que mantiene invicto a LOS TIOS FC en un encuentro condicionado por las mermas en las convocatorias de ambos conjuntos. Como explicó el entrenador Antonio Mayo, el equipo acudió con solo siete jugadores —únicamente dos relevos— y con dos piezas importantes limitadas en su despliegue físico: Esteban, que evitó forzar tras un problema en el cuádriceps el día anterior, y Antonio, que arrastraba molestias en el tobillo durante toda la semana. En el plano ofensivo faltó fluidez, asociación y movimiento atacando los espacios libres al no contar con más jugadores especialistas en el manejo del balón, por lo que Isra —sin socios con quienes asociarse— resolvió el ataque firmando los dos tantos en sendas jugadas individuales. En cambio, a nivel defensivo el bloque firmó un partido muy ordenado y solidario en el que los dos goles encajados respondieron más a la mala suerte que a aciertos del rival, sobresaliendo de nuevo Héctor —infranqueable en el cuerpo a cuerpo y en gestiones de velocidad— y el enorme sacrificio táctico y coordinación de Javi, sumando un punto clave en una jornada en la que pinchó el otro colíder ante un colista.',
    tacticalNotes: [
      'Gestión de convocatoria corta y mermas físicas: siete jugadores (dos relevos), con Esteban tocado del cuádriceps y Antonio con molestias en el tobillo toda la semana.',
      'Falta de fluidez y asociación en ataque por ausencia de más jugadores con manejo de balón y poco movimiento hacia los espacios libres; Isra generó y marcó los dos goles en jugadas individuales.',
      'Muy buen partido defensivo, ordenado y solidario (los dos goles rivales llegaron más por mala suerte que por acierto contrario).',
      'Actuaciones defensivas destacadas de Héctor (infranqueable en el cuerpo a cuerpo y en velocidad) y de Javi (muy sacrificado y coordinado sin balón).',
      'Lectura competitiva de Antonio Mayo: salvar puntos ante equipos de detrás y en duelos directos tras el pinchazo del otro colíder con un colista.',
    ],
    misterBoard: {
      coach: 'Antonio Mayo',
      headline:
        '«Obtenemos un buen resultado teniendo en cuenta los recursos que teníamos; en defensa hemos estado muy ordenados y muy solidarios»',
      quotes: [
        '«En ataque no hemos estado nada acertados ni fluidos: ha faltado movimiento y asociación, e Isra no ha tenido más que la posibilidad de hacer alguna jugada individual, y así han sido los dos goles.»',
        '«Hemos acudido con siete, con solo dos relevos, y con Esteban mermado del cuádriceps y Antonio con molestias en el tobillo toda la semana.»',
        '«Destaco de nuevo mucho a Héctor: hoy en día es infranqueable, combate bien en el cuerpo a cuerpo y en velocidad; y Javi ha estado muy sacrificado y coordinado.»',
        '«Es muy importante seguir salvando los partidos ante los de atrás para que en los enfrentamientos directos los tres de arriba no sean tan decisivos.»',
      ],
      keyTakeaways: [
        'Resiliencia con convocatoria corta (7 jugadores, 2 relevos) y con Esteban y Antonio mermados físicamente.',
        'Rigor defensivo y solidaridad colectiva: Héctor infranqueable atrás y gran sacrificio táctico de Javi.',
        'Pegada individual de Isra (doblete) para sostener al equipo en un día sin fluidez asociativa ni ruptura a los espacios.',
        'Valor del empate ante un rival directo de la zona alta (3º clasificado) en una liga donde todos se dejan puntos ante equipos de abajo.',
      ],
    },
  },
  'j5-bdp-tios': {
    matchId: 'j5-bdp-tios',
    matchday: 5,
    recordedAt: '15/12/2026',
    finalScore: { home: 4, away: 0 },
    mvpStatus: 'Decidido: Isra',
    standingsConsequence:
      'Primera derrota de la temporada (4-0); LOS TIOS FC se mantiene con 10 puntos (3V, 1E, 1D, 0 DG).',
    automaticConclusion:
      'Primera derrota del curso (4-0) ante BDP POST PARTIDO en un encuentro marcado por el estreno del sistema en caja (dejando atrás el rombo en bloque bajo), la falta de ritmo y autocrítica tanto en pista como en el banquillo, además de la polémica arbitral con la expulsión por doble amarilla de Esteban.',
    chronicle:
      'Derrota por 4-0 de LOS TIOS FC ante BDP POST PARTIDO en la Jornada 5, en un partido donde el equipo acusó la falta de ritmo y no logró desplegar su juego habitual ni desde la pista ni desde el banquillo. El encuentro estuvo marcado en el plano táctico por el estreno por primera vez del sistema en caja —abandonando el habitual rombo defendiendo en bloque bajo—, una disposición en la que los dos jugadores más adelantados asumen la presión arriba pero son también los mismos dos que quedan atrás cuando el rival ataca en posicional. El choque dejó además malestar en el vestuario por una actuación arbitral muy cuestionada, especialmente por la expulsión por doble amarilla de Esteban (junto a la amonestación vista por Isra), aunque dentro del propio grupo se asumió con autocrítica que el resultado fue merecido por el rendimiento ofrecido. En esta ocasión no hubo audio postpartido del entrenador Antonio Mayo, pero el míster envió mensajes de ánimo y autocrítica constructiva al grupo asumiendo el cambio de sistema como causa principal y llamando a aprender juntos para seguir creciendo.',
    tacticalNotes: [
      'Cambio de sistema (de rombo a caja): por primera vez se dejó el rombo defendiendo en bloque bajo para jugar en caja, donde los dos de arriba presionan y son también los mismos dos que quedan atrás cuando toca defender el ataque posicional rival.',
      'Autocrítica del vestuario y ritmo de partido: el equipo coincidió en que faltó ritmo y en que el resultado fue merecido por no haber jugado como se debía tanto en el campo como en el banquillo.',
      'Incidencias arbitrales: el grupo señaló un arbitraje malo y cuestionó especialmente la expulsión por doble amarilla de Esteban, en un partido en el que Isra también vio amarilla.',
    ],
    misterBoard: {
      coach: 'Antonio Mayo',
      sourceNote: 'Mensajes escritos del míster (sin audio en esta jornada)',
      headline:
        '«Chavales, cabeza arriba, aprendemos y seguimos; a veces el deporte es así de injusto y tenemos que saber convivir con ello, esto es parte de nuestro proceso de crecimiento gracias a lo cual estamos aquí»',
      quotes: [
        '«Chavales, cabeza arriba, aprendemos y seguimos, a veces el deporte es así de injusto y tenemos que saber convivir con ello, esto es parte de nuestro proceso de crecimiento gracias a lo cual estamos aquí.»',
        '«Admito que se debe a una causa: el cambio de sistema.»',
        '«Sí, señores, sí... aprendamos todos para seguir creciendo como equipo.»',
      ],
      keyTakeaways: [
        'Autocrítica del míster sobre el dibujo táctico: Antonio Mayo asumió que el tropiezo responde al cambio de sistema aplicado por primera vez (pasar del rombo en bloque bajo a jugar en caja, con los dos puntas presionando y siendo los mismos dos que quedan atrás en defensa posicional).',
        'Lectura colectiva del vestuario: el grupo reconoció falta de ritmo y que el marcador fue merecido al no haber rendido como tocaba tanto en la pista como en el banquillo, señalando además un mal arbitraje y cuestionando la roja a Esteban.',
        'Mensaje de calma y crecimiento: mantener la cabeza arriba y convertir la derrota en aprendizaje común dentro del proceso de evolución del equipo.',
      ],
    },
  },
  'j6-batmovil-tios': {
    matchId: 'j6-batmovil-tios',
    matchday: 6,
    recordedAt: '20/12/2026',
    finalScore: { home: 5, away: 2 },
    mvpStatus: 'Decidido: José',
    standingsConsequence:
      'Derrota por 5-2 en la Jornada 6; LOS TIOS FC se mantiene con 10 puntos.',
    automaticConclusion:
      'Derrota por 5-2 ante BATMÓVIL F.C. con tantos de Javier y Mario y asistencia de Antonio. MVP para José con 6 paradas.',
    chronicle:
      'LOS TIOS FC cayó por 5-2 en su visita a BATMÓVIL F.C. en la Jornada 6. Los goles de LOS TIOS FC fueron obra de Javier y Mario, con una asistencia de Antonio. José fue elegido MVP del encuentro tras realizar 6 paradas.',
    tacticalNotes: [
      'Goles de LOS TIOS FC: Javier (1) y Mario (1).',
      'Asistencia de LOS TIOS FC: Antonio (1).',
      'MVP del encuentro: José (6 paradas).',
    ],
  },
};

// ============================================================================
// 🔒 SECCIÓN PROTEGIDA: NOTAS DE SCOUTING EXTERNO ("Mas Detalles")
// ============================================================================
const scoutingNotesData = {
  'j6-batmovil-tios': {
    badge: 'Informe cruzado puntual · J6',
    externalSource: {
      origin: 'Míster de LA ORDEN F. S.',
      label: 'Scouting rival (terceros)',
      highlights: [
        {
          title: 'Físico y edad',
          detail: 'Chavales de 25–27 años, grandes y con mucho cuerpo.',
          tag: 'Referencia externa',
        },
        {
          title: 'Defensa',
          detail:
            'Dejan muchos huecos al abrirse; "defender no saben defender" (referencia del 10-1 de La Orden).',
          tag: 'Referencia externa',
        },
        {
          title: 'Pívot',
          detail:
            'Muy grande, aguanta muy bien la pelota y le pega fuerte, aunque limitado técnicamente.',
          tag: 'Referencia externa',
        },
        {
          title: 'Portería',
          detail:
            'Posible ausencia de portero fijo; suele colocarse un jugador de campo.',
          tag: 'Hipótesis por confirmar',
        },
      ],
      quote:
        'Si juegan en bloque bajo, bien, contundente, y hacen las contras muy ligero, con un cierre, las dos alas y el pívot… le puedes meter unos pocos.',
    },
    misterNote: {
      author: 'Antonio Mayo',
      label: 'Ratificación Míster (Antonio Mayo)',
      text: 'Me ratifica el perfil de equipo nuevo, de reciente constitución y sin referencia en redes sociales. Lo tienen todo por hacer; lo que vayan ajustando será, si acaso, para la segunda mitad. Tenemos que tener claras nuestras limitaciones para mañana y nuestros puntos fuertes.',
    },
    actionPlan: [
      {
        title: 'Cómo hacerles daño',
        items: [
          'Salir a la contra con rapidez: conducción del cierre y amplitud con las dos alas.',
          'Atacar los huecos que dejan cuando se abren en repliegue.',
        ],
      },
      {
        title: 'Qué vigilar',
        items: [
          'Protección y contundencia en bloque bajo frente a su pívot de espaldas.',
          'Bloquear líneas de disparo y segundas jugadas tras sus golpeos lejanos.',
        ],
      },
      {
        title: 'Regla de oro',
        items: [
          'No dar el partido por hecho por el scouting externo.',
          'Mantener el foco en nuestras limitaciones y leer posibles ajustes en la segunda mitad.',
        ],
      },
    ],
  },
};

// ============================================================================
// 2. FUNCIONES DE CÁLCULO Y RECONSTRUCCIÓN HISTÓRICA
// ============================================================================

function buildStandingsUpToMatchday(matches, teams, upToMatchday) {
  const safeMatches = Array.isArray(matches) ? matches : [];
  const safeTeams = Array.isArray(teams) ? teams : [];

  const table = safeTeams.map((team) => ({
    ...team,
    pj: 0,
    pg: 0,
    pe: 0,
    pp: 0,
    pnp: team.pnp || 0,
    tf: 0,
    tc: 0,
    dg: 0,
    puntos: 0,
    form: [],
    homeRecord: { pj: 0, pg: 0, pe: 0, pp: 0, tf: 0, tc: 0, pts: 0 },
    awayRecord: { pj: 0, pg: 0, pe: 0, pp: 0, tf: 0, tc: 0, pts: 0 },
  }));

  const map = Object.fromEntries(table.map((t) => [t.id, t]));

  const relevant = safeMatches
    .filter(
      (m) =>
        m.matchday <= upToMatchday &&
        m.played &&
        m.homeGoals !== null &&
        m.awayGoals !== null
    )
    .sort((a, b) => a.matchday - b.matchday);

  relevant.forEach((m) => {
    const home = map[m.homeId];
    const away = map[m.awayId];
    if (!home || !away) return;

    home.pj += 1;
    away.pj += 1;
    home.homeRecord.pj += 1;
    away.awayRecord.pj += 1;

    home.tf += m.homeGoals;
    home.tc += m.awayGoals;
    home.homeRecord.tf += m.homeGoals;
    home.homeRecord.tc += m.awayGoals;

    away.tf += m.awayGoals;
    away.tc += m.homeGoals;
    away.awayRecord.tf += m.awayGoals;
    away.awayRecord.tc += m.homeGoals;

    if (m.homeGoals > m.awayGoals) {
      home.pg += 1;
      home.puntos += 3;
      home.homeRecord.pg += 1;
      home.homeRecord.pts += 3;
      home.form.push('W');

      away.pp += 1;
      away.awayRecord.pp += 1;
      away.form.push('L');
    } else if (m.homeGoals < m.awayGoals) {
      away.pg += 1;
      away.puntos += 3;
      away.awayRecord.pg += 1;
      away.awayRecord.pts += 3;
      away.form.push('W');

      home.pp += 1;
      home.homeRecord.pp += 1;
      home.form.push('L');
    } else {
      home.pe += 1;
      home.puntos += 1;
      home.homeRecord.pe += 1;
      home.homeRecord.pts += 1;
      home.form.push('D');

      away.pe += 1;
      away.puntos += 1;
      away.awayRecord.pe += 1;
      away.awayRecord.pts += 1;
      away.form.push('D');
    }
  });

  table.forEach((t) => {
    t.dg = t.tf - t.tc;
  });

  table.sort((a, b) => {
    if (b.puntos !== a.puntos) return b.puntos - a.puntos;
    if (b.dg !== a.dg) return b.dg - a.dg;
    if (b.tf !== a.tf) return b.tf - a.tf;
    return a.name.localeCompare(b.name);
  });

  return table.map((item, idx) => ({
    ...item,
    position: idx + 1,
  }));
}

function computeStreakMetrics(formArray = []) {
  let currentType = null;
  let currentLength = 0;

  for (let i = formArray.length - 1; i >= 0; i--) {
    const res = formArray[i];
    if (i === formArray.length - 1) {
      currentType = res;
      currentLength = 1;
    } else if (res === currentType) {
      currentLength += 1;
    } else {
      break;
    }
  }

  let maxWinStreak = 0;
  let runningWin = 0;
  let maxLossStreak = 0;
  let runningLoss = 0;

  formArray.forEach((r) => {
    if (r === 'W') {
      runningWin += 1;
      maxWinStreak = Math.max(maxWinStreak, runningWin);
      runningLoss = 0;
    } else if (r === 'L') {
      runningLoss += 1;
      maxLossStreak = Math.max(maxLossStreak, runningLoss);
      runningWin = 0;
    } else {
      runningWin = 0;
      runningLoss = 0;
    }
  });

  const currentLabel =
    currentLength === 0
      ? 'Sin partidos'
      : currentType === 'W'
      ? `${currentLength}V`
      : currentType === 'D'
      ? `${currentLength}E`
      : `${currentLength}D`;

  return {
    currentType,
    currentLength,
    currentLabel,
    maxWinStreak,
    maxLossStreak,
  };
}

// ============================================================================
// 3. ESCUDO DE "LOS TIOS FC", INCRUSTACIÓN INSTAGRAM Y GRÁFICA DE EVOLUCIÓN
// ============================================================================

const teamCrests = {
  t1: '/escudo-los-tios.png',
  t2: '/balompedica.webp',
  t3: '/la-orden-fs.webp',
  t5: '/goat-fc.webp',
  t6: '/batmovil-fc.webp',
  t7: '/deportivo-de-triana.webp',
};

function LosTiosCrest({ className = 'w-11 h-11' }) {
  return (
    <img
      src="/escudo-los-tios.png"
      alt="Escudo LOS TIOS FC"
      className={`${className} rounded-full object-contain shrink-0 select-none`}
    />
  );
}

function TeamCrest({ teamId, name = 'Equipo', className = 'w-12 h-12', fallbackLabel = '' }) {
  const src = teamCrests[teamId];
  if (src) {
    return (
      <img
        src={src}
        alt={`Escudo ${name}`}
        className={`${className} rounded-full object-contain shrink-0 select-none`}
      />
    );
  }
  return (
    <div
      className={`${className} rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center font-black text-zinc-200 text-xs shrink-0`}
    >
      {fallbackLabel}
    </div>
  );
}

function InstagramEmbedCard({ permalink, featured = false }) {
  return (
    <div
      className={`w-full max-w-full overflow-x-hidden bg-zinc-950/90 border border-zinc-800/90 rounded-2xl p-1 sm:p-4 flex justify-center ${
        featured ? 'w-full' : ''
      }`}
    >
      <div
        className={`w-full max-w-full flex justify-center overflow-hidden rounded-xl ${
          featured ? 'max-w-[540px] mx-auto' : 'max-w-[400px] mx-auto'
        }`}
      >
        <div className="-mt-[54px] -mb-[162px] w-full flex justify-center scale-[0.90] sm:scale-100 origin-top">
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={permalink}
            data-instgrm-version="14"
            style={{
              background: '#09090b',
              border: '0',
              borderRadius: '12px',
              boxShadow: 'none',
              margin: '0 auto',
              maxWidth: '100%',
              minWidth: '0',
              padding: '0',
              width: '100%',
            }}
          />
        </div>
      </div>
    </div>
  );
}

function MatchdayEvolutionChart({
  matchdays = [],
  seriesList = [],
  metric = 'position',
  onChangeMetric,
  title = 'Evolución por jornada',
  subtitle = '',
}) {
  const safeMatchdays = matchdays.length > 0 ? matchdays : [1];
  const width = 640;
  const height = 220;
  const padLeft = 42;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 34;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const xForIndex = (idx) => {
    if (safeMatchdays.length <= 1) return padLeft + plotW / 2;
    return padLeft + (idx / (safeMatchdays.length - 1)) * plotW;
  };

  const allValues = seriesList.flatMap((s) =>
    (s.values || []).filter((v) => v !== null && v !== undefined && !Number.isNaN(Number(v)))
  );

  const minVal =
    metric === 'position' ? 1 : Math.min(0, ...(allValues.length ? allValues : [0]));
  const maxVal =
    metric === 'position' ? 8 : Math.max(4, ...(allValues.length ? allValues : [5]));

  const yForValue = (val) => {
    if (metric === 'position') {
      const ratio = (Number(val) - 1) / Math.max(1, 8 - 1);
      return padTop + ratio * plotH;
    }
    const span = Math.max(1, maxVal - minVal);
    const ratio = (Number(val) - minVal) / span;
    return padTop + (1 - ratio) * plotH;
  };

  const yTicks =
    metric === 'position'
      ? [1, 2, 4, 6, 8]
      : [minVal, Math.round((minVal + maxVal) / 2), maxVal].filter(
          (v, i, arr) => arr.indexOf(v) === i
        );

  return (
    <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-white">{title}</h4>
          {subtitle && <p className="text-xs text-zinc-400">{subtitle}</p>}
        </div>
        {typeof onChangeMetric === 'function' && (
          <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-xl border border-zinc-800 self-start sm:self-auto">
            {[
              { id: 'position', label: 'Posición' },
              { id: 'points', label: 'Puntos' },
              { id: 'goalsFor', label: 'TF' },
              { id: 'goalsAgainst', label: 'TC' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onChangeMetric(m.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  metric === m.id
                    ? 'bg-red-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs">
        {seriesList.map((s) => (
          <div key={s.id} className="inline-flex items-center gap-1.5 text-zinc-300">
            <span
              className="w-3 h-1 rounded-full inline-block"
              style={{ backgroundColor: s.color }}
            />
            <span className="font-semibold">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[340px] select-none"
          role="img"
          aria-label={title}
        >
          {yTicks.map((tick) => {
            const y = yForValue(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  x2={width - padRight}
                  y1={y}
                  y2={y}
                  stroke="#27272a"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#a1a1aa"
                  fontSize="11"
                  fontWeight="600"
                >
                  {metric === 'position' ? `${tick}º` : tick}
                </text>
              </g>
            );
          })}

          {safeMatchdays.map((md, idx) => (
            <text
              key={md}
              x={xForIndex(idx)}
              y={height - 10}
              textAnchor="middle"
              fill="#a1a1aa"
              fontSize="11"
              fontWeight="700"
            >
              J{md}
            </text>
          ))}

          {seriesList.map((s) => {
            const vals = Array.isArray(s.values) ? s.values : [];
            const points = vals
              .map((val, idx) => {
                if (val === null || val === undefined || Number.isNaN(Number(val))) return null;
                return {
                  x: xForIndex(idx),
                  y: yForValue(val),
                  val,
                  md: safeMatchdays[idx] ?? idx + 1,
                };
              })
              .filter(Boolean);

            if (points.length === 0) return null;

            const pathD = points
              .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
              .join(' ');

            return (
              <g key={s.id}>
                {points.length > 1 && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={s.highlight ? '3.2' : '2.2'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={s.highlight ? 1 : 0.85}
                  />
                )}
                {points.map((pt) => (
                  <g key={`${s.id}-j${pt.md}`}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={s.highlight ? '4.5' : '3.5'}
                      fill="#121215"
                      stroke={s.color}
                      strokeWidth="2.4"
                    />
                    <text
                      x={pt.x}
                      y={pt.y - 8}
                      textAnchor="middle"
                      fill="#e4e4e7"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {metric === 'position' ? `${pt.val}º` : pt.val}
                    </text>
                  </g>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 4. COMPONENTE PRINCIPAL DE LA APLICACIÓN
// ============================================================================

const TACTICAL_SYSTEMS = {
  rombo: {
    id: 'rombo',
    label: 'Rombo (1-1-2-1)',
    shortLabel: 'Rombo',
    slots: [
      { id: 'slot1', label: 'POR', roleName: 'Portero', x: 50, y: 86 },
      { id: 'slot2', label: 'CIE', roleName: 'Cierre', x: 50, y: 66 },
      { id: 'slot3', label: 'ALA', roleName: 'Ala Izq.', x: 20, y: 44 },
      { id: 'slot4', label: 'ALA', roleName: 'Ala Der.', x: 80, y: 44 },
      { id: 'slot5', label: 'PIV', roleName: 'Pívot', x: 50, y: 21 },
    ],
  },
  caja: {
    id: 'caja',
    label: 'Caja (1-2-2)',
    shortLabel: 'Caja',
    slots: [
      { id: 'slot1', label: 'POR', roleName: 'Portero', x: 50, y: 86 },
      { id: 'slot2', label: 'CIE', roleName: 'Cierre Izq.', x: 28, y: 62 },
      { id: 'slot3', label: 'CIE', roleName: 'Cierre Der.', x: 72, y: 62 },
      { id: 'slot4', label: 'ALA', roleName: 'Ala/Pívot Izq.', x: 28, y: 26 },
      { id: 'slot5', label: 'ALA', roleName: 'Ala/Pívot Der.', x: 72, y: 26 },
    ],
  },
};

function FutsalFutCard({
  player,
  slotLabel,
  isMvp = false,
  responsive = false,
  inPitchBadge = null,
  onClick,
}) {
  const clipStyle = {
    clipPath: 'polygon(14% 0%, 86% 0%, 100% 10%, 100% 82%, 50% 100%, 0% 82%, 0% 10%)',
  };

  const sizeClass = responsive
    ? 'w-[clamp(74px,13.5vw,122px)] h-[clamp(96px,17.5vw,158px)]'
    : 'w-[76px] h-[100px] sm:w-[90px] sm:h-[118px]';

  if (!player) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group relative flex flex-col items-center justify-center transition-transform active:scale-95 hover:scale-105 cursor-pointer ${sizeClass}`}
      >
        <div
          style={clipStyle}
          className="w-full h-full bg-zinc-950/75 border-2 border-dashed border-white/60 hover:border-yellow-400 flex flex-col items-center justify-center gap-1 shadow-xl backdrop-blur-xs"
        >
          <span className="text-lg md:text-2xl font-black text-white/80 leading-none">+</span>
          <span className="text-[9px] md:text-[11px] font-black tracking-wider text-yellow-300 uppercase">
            {slotLabel}
          </span>
        </div>
      </button>
    );
  }

  const isGk = player.role === 'Portero';
  const stat1Label = isGk ? 'PAR' : 'GOL';
  const stat1Val = isGk ? player.saves : player.goals;
  const stat2Label = isGk ? 'ENC' : 'ASI';
  const stat2Val = isGk ? player.conceded : player.assists;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex flex-col items-center transition-transform active:scale-95 hover:scale-105 cursor-pointer select-none ${sizeClass}`}
    >
      {/* Borde exterior metálico */}
      <div
        style={clipStyle}
        className={`w-full h-full p-[2px] shadow-[0_8px_20px_rgba(0,0,0,0.65)] ${
          isMvp
            ? 'bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-700'
            : 'bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-700'
        }`}
      >
        {/* Fondo interior de la carta */}
        <div
          style={clipStyle}
          className={`relative w-full h-full flex flex-col justify-between overflow-hidden ${
            isMvp
              ? 'bg-gradient-to-br from-[#09090b] via-[#18181b] to-[#27272a]'
              : 'bg-gradient-to-b from-[#7f1d1d] via-[#450a0a] to-[#09090b]'
          }`}
        >
          {/* Brillo diagonal sutil para carta MVP */}
          {isMvp && (
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-400/20 to-transparent pointer-events-none" />
          )}

          {/* Dorsal y sigla de posición arriba a la izquierda */}
          <div className="absolute top-1.5 left-1.5 md:top-2 md:left-2 z-20 flex flex-col items-center leading-none">
            <span
              className={`text-[11px] md:text-[15px] font-black drop-shadow ${
                isMvp ? 'text-yellow-300' : 'text-yellow-400'
              }`}
            >
              {player.number != null ? player.number : '—'}
            </span>
            <span
              className={`text-[7px] md:text-[8.5px] font-black tracking-tight uppercase mt-0.5 ${
                isMvp ? 'text-amber-200' : 'text-yellow-200/90'
              }`}
            >
              {slotLabel}
            </span>
          </div>

          {/* Etiqueta MVP exclusiva del último MVP */}
          {isMvp && (
            <span className="absolute top-1.5 right-1.5 md:top-2 md:right-2 z-20 px-1 py-0.5 rounded bg-yellow-400 text-zinc-950 text-[6px] md:text-[7.5px] font-black leading-none tracking-tight">
              MVP
            </span>
          )}

          {/* Foto del jugador */}
          {isMvp ? (
            <div className="relative flex-1 w-full flex items-end justify-center pt-1 overflow-hidden pointer-events-none">
              <img
                src={getPlayerImage(player.id)}
                alt={player.name}
                className="w-[92%] h-[108%] object-contain object-top translate-y-1 drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)]"
              />
            </div>
          ) : (
            <div
              className="relative flex-1 w-full flex items-start justify-center pt-1 overflow-hidden pointer-events-none"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 56%, transparent 94%)',
                maskImage: 'linear-gradient(to bottom, black 56%, transparent 94%)',
              }}
            >
              <img
                src={getPlayerImage(player.id)}
                alt={player.name}
                className="w-[100%] h-[185%] max-w-none object-cover object-[50%_10%] scale-125 origin-top drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)]"
              />
            </div>
          )}

          {/* Base con nombre en mayúsculas y micro-estadísticas en escritorio */}
          <div
            className={`relative z-20 w-full px-1 pb-2 md:pb-2.5 pt-1 text-center ${
              isMvp
                ? 'bg-gradient-to-t from-black via-black/95 to-transparent'
                : 'bg-gradient-to-t from-black via-black/90 to-transparent'
            }`}
          >
            <p
              className={`font-black uppercase truncate leading-none tracking-tight ${
                responsive ? 'text-[clamp(8px,1.2vw,11px)]' : 'text-[8.5px] sm:text-[10px]'
              } ${isMvp ? 'text-yellow-300' : 'text-yellow-100'}`}
            >
              {player.name}
            </p>
            <div className="hidden md:flex items-center justify-center gap-2 mt-1 text-[8px] font-bold leading-none text-amber-300/95">
              <span>
                {stat1Val} {stat1Label}
              </span>
              <span className="opacity-40">|</span>
              <span>
                {stat2Val} {stat2Label}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador en cajón selector si ya está en pista */}
      {inPitchBadge && (
        <span className="absolute -bottom-1.5 z-30 px-1.5 py-0.5 rounded-full bg-emerald-500 text-zinc-950 text-[8px] font-black shadow border border-zinc-950">
          {inPitchBadge}
        </span>
      )}
    </button>
  );
}

export default function App() {
  const latestOurMatchInitial = useMemo(
    () =>
      matchesData
        .filter((m) => m.played && (m.homeId === 't1' || m.awayId === 't1'))
        .sort((a, b) => a.matchday - b.matchday)
        .at(-1),
    []
  );

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'postmatch' | 'dossier' | 'league' | 'squad' | 'social'
  const [selectedPostMatchId, setSelectedPostMatchId] = useState(
    latestOurMatchInitial?.id || 'j1-iss-tios'
  );
  const [dossierSection, setDossierSection] = useState('overview'); // 'overview' | 'common' | 'compare' | 'profile' | 'simulator' | 'reports'
  const [leagueSection, setLeagueSection] = useState('fixtures'); // 'fixtures' | 'global'

  const [selectedMatchday, setSelectedMatchday] = useState(
    latestOurMatchInitial?.matchday || 1
  );
  const [onlyOurMatches, setOnlyOurMatches] = useState(false);

  const [selectedTeamEvolutionId, setSelectedTeamEvolutionId] = useState('t3');
  const [dossierChartMetric, setDossierChartMetric] = useState('position');
  const [leagueChartMetric, setLeagueChartMetric] = useState('position');

  const [simScenario, setSimScenario] = useState('WIN'); // 'WIN' | 'DRAW' | 'LOSS' | 'CUSTOM'
  const [customOurGoals, setCustomOurGoals] = useState(2);
  const [customRivalGoals, setCustomRivalGoals] = useState(1);

  const [selectedPlayerModal, setSelectedPlayerModal] = useState(null);
  const [selectedMatchModal, setSelectedMatchModal] = useState(null);
  const [selectedTeamModalId, setSelectedTeamModalId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('Todos');
  const [sortConfig, setSortConfig] = useState({ key: 'goals', direction: 'desc' });
  const [squadViewMode, setSquadViewMode] = useState('cards');
  // Estado del Simulador de Campo (Pizarra Táctica 5v5)
  const [tacticalSystem, setTacticalSystem] = useState('rombo'); // 'rombo' | 'caja'
  const [activeQuintet, setActiveQuintet] = useState(1); // 1 | 2
  const [boardAssignments, setBoardAssignments] = useState(() => {
    const sortByStats = (a, b) => {
      if (b.goals !== a.goals) return b.goals - a.goals;
      if (b.assists !== a.assists) return b.assists - a.assists;
      return b.pj - a.pj;
    };

    const gks = [...playersData]
      .filter((p) => p.role === 'Portero')
      .sort((a, b) => {
        if (b.pj !== a.pj) return b.pj - a.pj;
        return sortByStats(a, b);
      });

    const defenders = [...playersData]
      .filter((p) => p.role === 'Defensa')
      .sort(sortByStats);

    const midfielders = [...playersData]
      .filter((p) => p.role === 'Medio')
      .sort(sortByStats);

    const forwards = [...playersData]
      .filter((p) => p.role === 'Delantero')
      .sort(sortByStats);

    // Control de ya asignados para cubrir cualquier hueco con el siguiente mejor disponible sin repetir
    const pickNext = (pool, used) => {
      const found = pool.find((p) => !used.has(p.id));
      if (found) {
        used.add(found.id);
        return found.id;
      }
      return undefined;
    };

    const usedQ1 = new Set();
    const q1 = {
      slot1: pickNext(gks, usedQ1),
      slot2: pickNext(defenders, usedQ1),
      slot3: pickNext(midfielders, usedQ1),
      slot4: pickNext(midfielders, usedQ1),
      slot5: pickNext(forwards, usedQ1),
    };

    const usedQ2 = new Set(usedQ1);
    const allOutfield = [...defenders, ...midfielders, ...forwards].sort(sortByStats);
    const q2 = {
      slot1: pickNext(gks, usedQ2) || gks[0]?.id,
      slot2: pickNext(defenders, usedQ2) || pickNext(allOutfield, usedQ2),
      slot3: pickNext(midfielders, usedQ2) || pickNext(allOutfield, usedQ2),
      slot4: pickNext(midfielders, usedQ2) || pickNext(allOutfield, usedQ2),
      slot5: pickNext(forwards, usedQ2) || pickNext(allOutfield, usedQ2),
    };

    return { 1: q1, 2: q2 };
  });
  const [customSlotPositions, setCustomSlotPositions] = useState({ 1: {}, 2: {} });
  const [draggingSlotId, setDraggingSlotId] = useState(null);
  const dragMovedRef = React.useRef(false);
  const pitchRef = React.useRef(null);
  const [selectedBoardSlot, setSelectedBoardSlot] = useState(null);
  const [boardCopied, setBoardCopied] = useState(false);

  // Control automático de scroll al cambiar de sección o abrir el Simulador de Campo
  useEffect(() => {
    if (activeTab === 'squad' && squadViewMode === 'board') {
      const timer = window.setTimeout(() => {
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: 'auto',
        });
      }, 0);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [activeTab, squadViewMode]);

  // Cargar y procesar embeds de Instagram cada vez que el usuario entra en 'Social'
  useEffect(() => {
    if (activeTab !== 'social') return;

    const processInstagramEmbeds = () => {
      if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
        window.instgrm.Embeds.process();
      }
    };

    const existingScript = document.querySelector('script[src*="instagram.com/embed.js"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      script.onload = processInstagramEmbeds;
      document.body.appendChild(script);
    } else {
      processInstagramEmbeds();
    }

    const timer = window.setTimeout(processInstagramEmbeds, 200);
    return () => window.clearTimeout(timer);
  }, [activeTab]);

  const playedMatchdays = useMemo(() => {
    const set = new Set(matchesData.filter((m) => m.played).map((m) => m.matchday));
    return Array.from(set).sort((a, b) => a - b);
  }, []);

  const latestPlayedMatchday = playedMatchdays.length
    ? playedMatchdays[playedMatchdays.length - 1]
    : 0;

  const standings = useMemo(
    () => buildStandingsUpToMatchday(matchesData, teamsData, latestPlayedMatchday),
    [latestPlayedMatchday]
  );

  const historicalStandingsByMatchday = useMemo(() => {
    return playedMatchdays.map((md) => ({
      matchday: md,
      table: buildStandingsUpToMatchday(matchesData, teamsData, md),
    }));
  }, [playedMatchdays]);

  const getTeamName = (id) => teamsData.find((t) => t.id === id)?.name || 'Equipo';
  const getTeamPosition = (teamId) =>
    standings.find((t) => t.id === teamId)?.position || '-';

  const nextMatch = useMemo(() => {
    return (
      matchesData.find((m) => !m.played && (m.homeId === 't1' || m.awayId === 't1')) ||
      matchesData.filter((m) => m.homeId === 't1' || m.awayId === 't1').slice(-1)[0] ||
      null
    );
  }, []);

  const nextRivalId = useMemo(() => {
    if (!nextMatch) return 't3';
    return nextMatch.homeId === 't1' ? nextMatch.awayId : nextMatch.homeId;
  }, [nextMatch]);

  const ourRow = useMemo(
    () => standings.find((t) => t.id === 't1') || standings[0] || null,
    [standings]
  );

  const rivalRow = useMemo(
    () => standings.find((t) => t.id === nextRivalId) || standings[1] || standings[0] || null,
    [standings, nextRivalId]
  );

  const recentOurMatches = useMemo(() => {
    return matchesData
      .filter((m) => m.played && (m.homeId === 't1' || m.awayId === 't1'))
      .sort((a, b) => a.matchday - b.matchday);
  }, []);

  const latestOurPlayedMatch = useMemo(() => {
    return recentOurMatches.length
      ? recentOurMatches[recentOurMatches.length - 1]
      : null;
  }, [recentOurMatches]);

  const latestOurPlayedMatchMvp = useMemo(() => {
    if (!latestOurPlayedMatch) return null;
    const stats = playerMatchStatsData[latestOurPlayedMatch.id] || [];
    const mvpEntry = stats.find((s) => s.mvp);
    if (!mvpEntry) return null;
    return playersData.find((p) => p.id === mvpEntry.playerId) || null;
  }, [latestOurPlayedMatch]);

  const latestOurPlayedMatchSummary = useMemo(() => {
    if (!latestOurPlayedMatch) return { scorers: 'Sin goles', assisters: 'Sin asistencias' };
    const stats = playerMatchStatsData[latestOurPlayedMatch.id] || [];
    const scorers = stats
      .filter((s) => s.goals > 0)
      .map((s) => {
        const name = playersData.find((p) => p.id === s.playerId)?.name || 'Jugador';
        return `${name} (${s.goals})`;
      });
    const assisters = stats
      .filter((s) => s.assists > 0)
      .map((s) => {
        const name = playersData.find((p) => p.id === s.playerId)?.name || 'Jugador';
        return `${name} (${s.assists})`;
      });
    return {
      scorers: scorers.length ? scorers.join(', ') : 'Sin goles',
      assisters: assisters.length ? assisters.join(', ') : 'Sin asistencias',
    };
  }, [latestOurPlayedMatch]);

  const getTeamPlayedMatches = (teamId) => {
    return matchesData
      .filter((m) => m.played && (m.homeId === teamId || m.awayId === teamId))
      .sort((a, b) => a.matchday - b.matchday)
      .map((m) => {
        const isHome = m.homeId === teamId;
        const gf = isHome ? m.homeGoals : m.awayGoals;
        const gc = isHome ? m.awayGoals : m.homeGoals;
        const rivalId = isHome ? m.awayId : m.homeId;
        const result = gf > gc ? 'W' : gf < gc ? 'L' : 'D';
        const pts = result === 'W' ? 3 : result === 'D' ? 1 : 0;
        return {
          ...m,
          isHome,
          gf,
          gc,
          rivalId,
          rivalName: getTeamName(rivalId),
          result,
          pts,
        };
      });
  };

  const ourPlayedHistory = useMemo(() => getTeamPlayedMatches('t1'), []);
  const rivalPlayedHistory = useMemo(
    () => getTeamPlayedMatches(nextRivalId),
    [nextRivalId]
  );

  const selectedTeamEvolutionMatches = useMemo(
    () => getTeamPlayedMatches(selectedTeamEvolutionId),
    [selectedTeamEvolutionId]
  );

  const selectedTeamModalData = useMemo(() => {
    if (!selectedTeamModalId) return null;
    const standing = standings.find((t) => t.id === selectedTeamModalId);
    if (!standing) return null;
    const played = getTeamPlayedMatches(selectedTeamModalId);
    const upcoming = matchesData
      .filter((m) => !m.played && (m.homeId === selectedTeamModalId || m.awayId === selectedTeamModalId))
      .sort((a, b) => a.matchday - b.matchday);
    const streak = computeStreakMetrics(standing.form);
    const avgFor = standing.pj > 0 ? (standing.tf / standing.pj).toFixed(2) : '0.00';
    const avgAgainst = standing.pj > 0 ? (standing.tc / standing.pj).toFixed(2) : '0.00';
    const pointsPct = standing.pj > 0 ? Math.round((standing.puntos / (standing.pj * 3)) * 100) : 0;

    return {
      standing,
      played,
      upcoming,
      streak,
      avgFor,
      avgAgainst,
      pointsPct,
    };
  }, [selectedTeamModalId, standings]);

  const buildTeamHistorySeries = (teamId) => {
    return historicalStandingsByMatchday.map(({ matchday, table }) => {
      const entry = table.find((r) => r.id === teamId);
      return {
        matchday,
        position: entry?.position ?? null,
        points: entry?.puntos ?? 0,
        goalsFor: entry?.tf ?? 0,
        goalsAgainst: entry?.tc ?? 0,
      };
    });
  };

  const ourHistorySeries = useMemo(
    () => buildTeamHistorySeries('t1'),
    [historicalStandingsByMatchday]
  );
  const rivalHistorySeries = useMemo(
    () => buildTeamHistorySeries(nextRivalId),
    [historicalStandingsByMatchday, nextRivalId]
  );

  const commonOpponentsAnalysis = useMemo(() => {
    const ourByOpponent = new Map();
    ourPlayedHistory.forEach((item) => ourByOpponent.set(item.rivalId, item));

    const rivalByOpponent = new Map();
    rivalPlayedHistory.forEach((item) => rivalByOpponent.set(item.rivalId, item));

    const commonIds = Array.from(ourByOpponent.keys()).filter((id) =>
      rivalByOpponent.has(id)
    );

    const items = commonIds.map((oppId) => {
      const ours = ourByOpponent.get(oppId);
      const rival = rivalByOpponent.get(oppId);
      const ourDiff = ours.gf - ours.gc;
      const rivalDiff = rival.gf - rival.gc;
      const ptsDiff = ours.pts - rival.pts;

      let betterTeam = 'Empate en rendimiento';
      if (ptsDiff > 0 || (ptsDiff === 0 && ourDiff > rivalDiff)) {
        betterTeam = 'LOS TIOS FC';
      } else if (ptsDiff < 0 || (ptsDiff === 0 && rivalDiff > ourDiff)) {
        betterTeam = getTeamName(nextRivalId);
      }

      return {
        opponentId: oppId,
        opponentName: getTeamName(oppId),
        ours,
        rival,
        ourDiff,
        rivalDiff,
        ptsDiff,
        betterTeam,
      };
    });

    const summary = items.reduce(
      (acc, cur) => {
        acc.ourPts += cur.ours.pts;
        acc.rivalPts += cur.rival.pts;
        acc.ourGF += cur.ours.gf;
        acc.ourGC += cur.ours.gc;
        acc.rivalGF += cur.rival.gf;
        acc.rivalGC += cur.rival.gc;
        if (cur.ours.result === 'W') acc.ourW += 1;
        else if (cur.ours.result === 'D') acc.ourD += 1;
        else acc.ourL += 1;

        if (cur.rival.result === 'W') acc.rivalW += 1;
        else if (cur.rival.result === 'D') acc.rivalD += 1;
        else acc.rivalL += 1;
        return acc;
      },
      {
        count: items.length,
        ourPts: 0,
        rivalPts: 0,
        ourGF: 0,
        ourGC: 0,
        rivalGF: 0,
        rivalGC: 0,
        ourW: 0,
        ourD: 0,
        ourL: 0,
        rivalW: 0,
        rivalD: 0,
        rivalL: 0,
      }
    );

    return { items, summary };
  }, [ourPlayedHistory, rivalPlayedHistory, nextRivalId]);

  const rivalProfile = useMemo(() => {
    if (!rivalRow || rivalRow.pj === 0) {
      return {
        traits: ['Sin partidos disputados suficientes para perfil estadístico.'],
        strengths: ['Datos insuficientes'],
        weaknesses: ['Datos insuficientes'],
      };
    }

    const avgFor = rivalRow.tf / rivalRow.pj;
    const avgAgainst = rivalRow.tc / rivalRow.pj;
    const totalMatchesPlayed = standings.reduce((sum, t) => sum + t.pj, 0);
    const totalGoalsScored = standings.reduce((sum, t) => sum + t.tf, 0);
    const leagueAvgGoals = totalMatchesPlayed > 0 ? totalGoalsScored / totalMatchesPlayed : 2;

    const traits = [];
    const strengths = [];
    const weaknesses = [];

    if (avgFor >= leagueAvgGoals + 0.6) {
      traits.push(
        `Alta capacidad goleadora: promedia ${avgFor.toFixed(2)} tantos a favor por partido (media de la liga: ${leagueAvgGoals.toFixed(2)}).`
      );
      strengths.push(`Ataque prolífico (${rivalRow.tf} TF en ${rivalRow.pj} PJ)`);
    } else if (avgFor < 1.5) {
      traits.push(
        `Producción ofensiva moderada: promedia ${avgFor.toFixed(2)} tantos por encuentro.`
      );
      weaknesses.push(`Media goleadora contenida (${avgFor.toFixed(2)} TF/PJ)`);
    } else {
      traits.push(
        `Registro goleador equilibrado: ${rivalRow.tf} tantos a favor (${avgFor.toFixed(2)} por partido).`
      );
    }

    if (avgAgainst <= 1.35) {
      traits.push(
        `Solidez defensiva en los datos registrados: encaja ${avgAgainst.toFixed(2)} tantos por partido (${rivalRow.tc} TC).`
      );
      strengths.push(`Defensa firme (${rivalRow.tc} TC en ${rivalRow.pj} PJ)`);
    } else if (avgAgainst >= leagueAvgGoals) {
      traits.push(
        `Encaja con frecuencia: recibe ${avgAgainst.toFixed(2)} tantos por partido (${rivalRow.tc} TC).`
      );
      weaknesses.push(`Vulnerabilidad defensiva (${avgAgainst.toFixed(2)} TC/PJ)`);
    } else {
      traits.push(
        `Encaja ${avgAgainst.toFixed(2)} tantos por encuentro (${rivalRow.tc} TC en total).`
      );
    }

    const streak = computeStreakMetrics(rivalRow.form);
    if (streak.currentType === 'W') {
      traits.push(`Dinámica positiva: encadena ${streak.currentLabel} en sus últimos partidos.`);
      strengths.push(`Racha activa (${streak.currentLabel})`);
    } else if (streak.currentType === 'L') {
      traits.push(`Dinámica negativa reciente: acumula ${streak.currentLabel}.`);
      weaknesses.push(`Racha reciente adversa (${streak.currentLabel})`);
    } else if (rivalRow.pe > 0) {
      traits.push(`Registra empates (${rivalRow.pe} PE) en su trayectoria.`);
    }

    if (rivalRow.homeRecord.pj > 0 && rivalRow.awayRecord.pj > 0) {
      const homePpg = rivalRow.homeRecord.pts / rivalRow.homeRecord.pj;
      const awayPpg = rivalRow.awayRecord.pts / rivalRow.awayRecord.pj;
      if (homePpg > awayPpg + 0.5) {
        traits.push(
          `Mejor rendimiento como local (${rivalRow.homeRecord.pts} pts en ${rivalRow.homeRecord.pj} PJ) que como visitante (${rivalRow.awayRecord.pts} pts en ${rivalRow.awayRecord.pj} PJ).`
        );
      } else if (awayPpg > homePpg + 0.5) {
        traits.push(
          `Mejor rendimiento como visitante (${rivalRow.awayRecord.pts} pts en ${rivalRow.awayRecord.pj} PJ) que como local (${rivalRow.homeRecord.pts} pts en ${rivalRow.homeRecord.pj} PJ).`
        );
      }
    }

    if (!strengths.length) strengths.push('Sin ventaja estadística destacada por tamaño de muestra');
    if (!weaknesses.length) weaknesses.push('Sin debilidad estadística marcada por tamaño de muestra');

    return { traits, strengths, weaknesses };
  }, [rivalRow, standings]);

  const statisticalForecast = useMemo(() => {
    if (nextMatch && preMatchReportsData[nextMatch.id]) {
      return preMatchReportsData[nextMatch.id];
    }

    const ourPpg = ourRow && ourRow.pj > 0 ? ourRow.puntos / ourRow.pj : 1.5;
    const rivalPpg = rivalRow && rivalRow.pj > 0 ? rivalRow.puntos / rivalRow.pj : 1.5;
    const isHomeOurs = nextMatch?.homeId === 't1';

    const ourOff = ourRow && ourRow.pj > 0 ? ourRow.tf / ourRow.pj : 1.8;
    const ourDef = ourRow && ourRow.pj > 0 ? ourRow.tc / ourRow.pj : 1.8;
    const rivalOff = rivalRow && rivalRow.pj > 0 ? rivalRow.tf / rivalRow.pj : 1.8;
    const rivalDef = rivalRow && rivalRow.pj > 0 ? rivalRow.tc / rivalRow.pj : 1.8;

    const rawOurXg = Math.max(
      0.6,
      Number(((ourOff + rivalDef) / 2 + (isHomeOurs ? 0.15 : -0.05)).toFixed(1))
    );
    const rawRivalXg = Math.max(
      0.6,
      Number(((rivalOff + ourDef) / 2 + (!isHomeOurs ? 0.15 : -0.05)).toFixed(1))
    );

    const diff = ourPpg - rivalPpg + (isHomeOurs ? 0.2 : -0.1);
    const winProb = Math.min(72, Math.max(18, Math.round(42 + diff * 12)));
    const lossProb = Math.min(72, Math.max(15, Math.round(33 - diff * 10)));
    const drawProb = Math.max(10, 100 - winProb - lossProb);

    return {
      matchId: nextMatch?.id || 'upcoming',
      matchday: nextMatch?.matchday || 5,
      generatedAt: '29/11/2026',
      status: 'PREPARTIDO',
      rivalId: nextRivalId,
      rivalName: getTeamName(nextRivalId),
      rivalPosBefore: rivalRow?.position ?? null,
      rivalPtsBefore: rivalRow?.puntos ?? 0,
      ourPosBefore: ourRow?.position ?? null,
      ourPtsBefore: ourRow?.puntos ?? 0,
      sampleNotice: `Muestra reducida (${latestPlayedMatchday} jornadas disputadas). Estimación orientativa.`,
      probabilities: { win: winProb, draw: drawProb, loss: lossProb },
      expectedGoals: {
        home: isHomeOurs ? rawOurXg : rawRivalXg,
        away: isHomeOurs ? rawRivalXg : rawOurXg,
      },
      keyContext: `Ritmo actual: ${ourPpg.toFixed(2)} pts/PJ de LOS TIOS FC frente a ${rivalPpg.toFixed(2)} pts/PJ de ${getTeamName(nextRivalId)}.`,
    };
  }, [nextMatch, nextRivalId, ourRow, rivalRow, latestPlayedMatchday]);

  const simulationResult = useMemo(() => {
    if (!nextMatch) return null;
    const targetMd = nextMatch.matchday;
    const isOursHome = nextMatch.homeId === 't1';

    let ourGoals = 2;
    let rivalGoals = 1;

    if (simScenario === 'WIN') {
      ourGoals = 2;
      rivalGoals = 1;
    } else if (simScenario === 'DRAW') {
      ourGoals = 1;
      rivalGoals = 1;
    } else if (simScenario === 'LOSS') {
      ourGoals = 1;
      rivalGoals = 2;
    } else {
      ourGoals = Math.max(0, Number(customOurGoals) || 0);
      rivalGoals = Math.max(0, Number(customRivalGoals) || 0);
    }

    const simulatedMatch = {
      ...nextMatch,
      played: true,
      homeGoals: isOursHome ? ourGoals : rivalGoals,
      awayGoals: isOursHome ? rivalGoals : ourGoals,
    };

    const updatedMatches = matchesData.map((m) =>
      m.id === nextMatch.id ? simulatedMatch : m
    );

    const projectedTable = buildStandingsUpToMatchday(updatedMatches, teamsData, targetMd);
    const projectedOurs = projectedTable.find((t) => t.id === 't1');

    const otherFixturesInMd = matchesData.filter(
      (m) => m.matchday === targetMd && m.id !== nextMatch.id
    );
    const pendingOtherCount = otherFixturesInMd.filter((m) => !m.played).length;

    const deltaPts = (projectedOurs?.puntos ?? 0) - (ourRow?.puntos ?? 0);

    return {
      projectedTable,
      projectedOurs,
      deltaPts,
      ourGoals,
      rivalGoals,
      pendingOtherCount,
      totalOtherCount: otherFixturesInMd.length,
      isExactPosition: pendingOtherCount === 0,
    };
  }, [nextMatch, simScenario, customOurGoals, customRivalGoals, ourRow]);

  const leagueGlobalMetrics = useMemo(() => {
    const firstMdTable = historicalStandingsByMatchday[0]?.table || standings;
    const lastMdTable =
      historicalStandingsByMatchday[historicalStandingsByMatchday.length - 1]?.table ||
      standings;

    const enriched = standings.map((team) => {
      const streak = computeStreakMetrics(team.form);
      const startPos = firstMdTable.find((t) => t.id === team.id)?.position ?? team.position;
      const endPos = lastMdTable.find((t) => t.id === team.id)?.position ?? team.position;
      const posChange = startPos - endPos;
      return {
        ...team,
        streak,
        startPos,
        endPos,
        posChange,
      };
    });

    return {
      topScorers: [...enriched].sort((a, b) => b.tf - a.tf),
      bestDefenses: [...enriched].sort((a, b) => a.tc - b.tc),
      bestStreaks: [...enriched].sort(
        (a, b) => b.streak.maxWinStreak - a.streak.maxWinStreak || b.puntos - a.puntos
      ),
      worstStreaks: [...enriched].sort(
        (a, b) => b.streak.maxLossStreak - a.streak.maxLossStreak || a.puntos - b.puntos
      ),
      biggestClimbers: [...enriched].sort((a, b) => b.posChange - a.posChange),
      biggestFallers: [...enriched].sort((a, b) => a.posChange - b.posChange),
    };
  }, [standings, historicalStandingsByMatchday]);

  const realLeaders = useMemo(() => {
    const pickBestLeader = (list = []) => {
      if (!list.length) return null;
      return [...list].sort((a, b) => {
        const gaDiff = b.goals + b.assists - (a.goals + a.assists);
        if (gaDiff !== 0) return gaDiff;
        return b.pj - a.pj;
      })[0];
    };

    const maxGoals = Math.max(...playersData.map((p) => p.goals));
    const pichichis = playersData.filter((p) => p.goals === maxGoals && maxGoals > 0);
    const pichichiFeatured = pickBestLeader(pichichis);

    const maxAssists = Math.max(...playersData.map((p) => p.assists));
    const topAssisters = playersData.filter((p) => p.assists === maxAssists && maxAssists > 0);
    const assisterFeatured = pickBestLeader(topAssisters);

    const maxMvp = Math.max(...playersData.map((p) => p.mvp));
    const topMvps = playersData.filter((p) => p.mvp === maxMvp && maxMvp > 0);
    const mvpFeatured = pickBestLeader(topMvps);

    const maxYellow = Math.max(...playersData.map((p) => p.yellowCards));
    const topYellow = playersData.filter((p) => p.yellowCards === maxYellow && maxYellow > 0);
    const yellowFeatured = pickBestLeader(topYellow);

    const goalkeeper =
      playersData.find((p) => p.role === 'Portero' && p.pj > 0) ||
      playersData.find((p) => p.role === 'Portero') ||
      playersData[0];

    return {
      maxGoals,
      pichichis,
      pichichiFeatured,
      maxAssists,
      topAssisters,
      assisterFeatured,
      maxMvp,
      topMvps,
      mvpFeatured,
      maxYellow,
      topYellow,
      yellowFeatured,
      goalkeeper,
    };
  }, []);

  const squadTotals = useMemo(() => {
    return playersData.reduce(
      (acc, p) => ({
        goals: acc.goals + p.goals,
        assists: acc.assists + p.assists,
        mvp: acc.mvp + p.mvp,
        yellowCards: acc.yellowCards + p.yellowCards,
        redCards: acc.redCards + (p.redCards || 0),
        conceded: acc.conceded + p.conceded,
      }),
      { goals: 0, assists: 0, mvp: 0, yellowCards: 0, redCards: 0, conceded: 0 }
    );
  }, []);

  const filteredAndSortedPlayers = useMemo(() => {
    return playersData
      .filter((p) => {
        const matchesName = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRole = roleFilter === 'Todos' || p.role === roleFilter;
        return matchesName && matchesRole;
      })
      .sort((a, b) => {
        const getVal = (pl, key) => {
          if (key === 'ga') return pl.goals + pl.assists;
          return pl[key];
        };
        const valA = getVal(a, sortConfig.key);
        const valB = getVal(b, sortConfig.key);
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return b.pj - a.pj;
      });
  }, [searchQuery, roleFilter, sortConfig]);

  const activePostMatchAnalysis = useMemo(() => {
    const matchObj =
      recentOurMatches.find((m) => m.id === selectedPostMatchId) ||
      latestOurPlayedMatch ||
      recentOurMatches[0];
    if (!matchObj) return null;

    const isHome = matchObj.homeId === 't1';
    const ourGoals = isHome ? matchObj.homeGoals : matchObj.awayGoals;
    const rivalGoals = isHome ? matchObj.awayGoals : matchObj.homeGoals;
    const rivalId = isHome ? matchObj.awayId : matchObj.homeId;
    const resultCode = ourGoals > rivalGoals ? 'W' : ourGoals < rivalGoals ? 'L' : 'D';
    const resultLabel =
      resultCode === 'W' ? 'VICTORIA' : resultCode === 'D' ? 'EMPATE' : 'DERROTA';

    const rawStats = (playerMatchStatsData[matchObj.id] || [])
      .map((entry) => {
        const pl = playersData.find((p) => p.id === entry.playerId);
        return pl ? { ...entry, player: pl } : null;
      })
      .filter(Boolean)
      .sort((a, b) => {
        if (a.mvp !== b.mvp) return a.mvp ? -1 : 1;
        if (b.goals !== a.goals) return b.goals - a.goals;
        if (b.assists !== a.assists) return b.assists - a.assists;
        return a.player.name.localeCompare(b.player.name);
      });

    const mvpPlayer = rawStats.find((s) => s.mvp)?.player || null;
    const totalMatchGoals = rawStats.reduce((sum, s) => sum + s.goals, 0);
    const totalMatchAssists = rawStats.reduce((sum, s) => sum + s.assists, 0);
    const totalMatchYellows = rawStats.reduce((sum, s) => sum + s.yellow, 0);
    const totalMatchReds = rawStats.reduce((sum, s) => sum + (s.red ? 1 : 0), 0);
    const totalMatchSaves = rawStats.reduce((sum, s) => sum + (s.saves || 0), 0);

    const preReport = preMatchReportsData[matchObj.id] || null;
    const postReport = postMatchReportsData[matchObj.id] || null;
    const tableAtMatchday = buildStandingsUpToMatchday(
      matchesData,
      teamsData,
      matchObj.matchday
    );
    const ourTableRowAtMd = tableAtMatchday.find((t) => t.id === 't1') || null;

    return {
      matchObj,
      isHome,
      ourGoals,
      rivalGoals,
      rivalId,
      rivalName: getTeamName(rivalId),
      resultCode,
      resultLabel,
      rawStats,
      mvpPlayer,
      totalMatchGoals,
      totalMatchAssists,
      totalMatchYellows,
      totalMatchReds,
      totalMatchSaves,
      preReport,
      postReport,
      ourTableRowAtMd,
    };
  }, [selectedPostMatchId, recentOurMatches, latestOurPlayedMatch]);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
    }));
  };

  const handleOpenOnzegol = (e) => {
    if (e) e.preventDefault();
    window.open(settingsData.onzegolUrl, '_blank', 'noopener,noreferrer');
  };

  const getRoleBadgeStyle = (role) => {
    switch (role) {
      case 'Portero':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'Defensa':
        return 'bg-sky-500/15 text-sky-400 border-sky-500/30';
      case 'Medio':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Delantero':
        return 'bg-red-500/15 text-red-400 border-red-500/30';
      default:
        return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
  };

  const renderFormPill = (res, idx) => {
    const label = res === 'W' ? 'V' : res === 'D' ? 'E' : 'D';
    const cls =
      res === 'W'
        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
        : res === 'D'
        ? 'bg-zinc-700/40 text-zinc-300 border-zinc-600/50'
        : 'bg-red-500/20 text-red-300 border-red-500/40';
    return (
      <span
        key={`${res}-${idx}`}
        className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-[11px] font-black border ${cls}`}
      >
        {label}
      </span>
    );
  };

  const navItems = [
    { id: 'dashboard', label: 'Inicio', icon: LayoutDashboard },
    { id: 'postmatch', label: 'PostPartido', icon: ClipboardCheck },
    { id: 'dossier', label: 'Próximo Rival', icon: Crosshair },
    { id: 'league', label: 'Liga IMD', icon: Trophy },
    { id: 'squad', label: 'Plantilla', icon: Users },
    { id: 'social', label: 'Social', icon: Instagram },
  ];

  const visibleMatches = useMemo(() => {
    if (onlyOurMatches) {
      return matchesData.filter((m) => m.homeId === 't1' || m.awayId === 't1');
    }
    return matchesData.filter((m) => m.matchday === selectedMatchday);
  }, [selectedMatchday, onlyOurMatches]);

  // Helpers del Simulador de Pizarra Táctica 5v5
  const currentSystemConfig = TACTICAL_SYSTEMS[tacticalSystem] || TACTICAL_SYSTEMS.rombo;
  const currentQuintetMap = boardAssignments[activeQuintet] || {};

  const handleAssignPlayerToSlot = (playerId) => {
    if (!selectedBoardSlot) return;
    setBoardAssignments((prev) => {
      const nextQuintet = { ...(prev[activeQuintet] || {}) };
      const existingSlotId = Object.keys(nextQuintet).find(
        (key) => nextQuintet[key] === playerId
      );
      const displacedPlayerId = nextQuintet[selectedBoardSlot] || null;
      if (existingSlotId && existingSlotId !== selectedBoardSlot) {
        if (displacedPlayerId) {
          nextQuintet[existingSlotId] = displacedPlayerId;
        } else {
          delete nextQuintet[existingSlotId];
        }
      }
      nextQuintet[selectedBoardSlot] = playerId;
      return { ...prev, [activeQuintet]: nextQuintet };
    });
    setSelectedBoardSlot(null);
  };

  const handleClearSlot = (slotId) => {
    setBoardAssignments((prev) => {
      const nextQuintet = { ...(prev[activeQuintet] || {}) };
      delete nextQuintet[slotId];
      return { ...prev, [activeQuintet]: nextQuintet };
    });
    setSelectedBoardSlot(null);
  };

  const handleClearQuintet = () => {
    setBoardAssignments((prev) => ({ ...prev, [activeQuintet]: {} }));
    setCustomSlotPositions((prev) => ({ ...prev, [activeQuintet]: {} }));
  };

  const handleChangeTacticalSystem = (sysId) => {
    setTacticalSystem(sysId);
    setCustomSlotPositions((prev) => ({ ...prev, [activeQuintet]: {} }));
  };

  const handleSlotPointerDown = (e, slotId) => {
    if (!pitchRef.current) return;
    dragMovedRef.current = false;
    setDraggingSlotId(slotId);
  };

  const handlePitchPointerMove = (e) => {
    if (!draggingSlotId || !pitchRef.current) return;
    const rect = pitchRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const clampedX = Math.max(8, Math.min(92, xPct));
    const clampedY = Math.max(8, Math.min(92, yPct));
    dragMovedRef.current = true;
    setCustomSlotPositions((prev) => ({
      ...prev,
      [activeQuintet]: {
        ...(prev[activeQuintet] || {}),
        [draggingSlotId]: { x: clampedX, y: clampedY },
      },
    }));
  };

  const handlePitchPointerUp = () => {
    setDraggingSlotId(null);
  };

  const handleCopyLineup = async () => {
    const lines = [
      `LOS TIOS FC · Quinteto ${activeQuintet} (${currentSystemConfig.label})`,
      ...currentSystemConfig.slots.map((slot) => {
        const pid = currentQuintetMap[slot.id];
        const pl = playersData.find((p) => p.id === pid);
        if (!pl) return `• ${slot.label}: (vacío)`;
        const dorsal = pl.number != null ? `#${pl.number} ` : '';
        return `• ${slot.label}: ${dorsal}${pl.name}`;
      }),
    ];
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setBoardCopied(true);
    window.setTimeout(() => setBoardCopied(false), 1800);
  };

  const quintetMetrics = useMemo(() => {
    const assignedPlayers = currentSystemConfig.slots
      .map((s) => playersData.find((p) => p.id === currentQuintetMap[s.id]))
      .filter(Boolean);
    return {
      count: assignedPlayers.length,
      goals: assignedPlayers.reduce((sum, p) => sum + p.goals, 0),
      assists: assignedPlayers.reduce((sum, p) => sum + p.assists, 0),
      mvps: assignedPlayers.reduce((sum, p) => sum + p.mvp, 0),
    };
  }, [currentSystemConfig, currentQuintetMap]);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col md:flex-row font-sans selection:bg-red-600 selection:text-white">
      {/* ====================================================================
          SIDEBAR ESCRITORIO
      ==================================================================== */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[#121215] border-r border-zinc-800/80 z-30">
        <div className="p-5 border-b border-zinc-800/80 flex items-center gap-3.5">
          <LosTiosCrest className="w-12 h-12 drop-shadow-[0_0_12px_rgba(220,38,38,0.35)]" />
          <div className="min-w-0">
            <h1 className="font-black text-base tracking-wide text-white truncate">
              {settingsData.displayName}
            </h1>
            <p className="text-[11px] text-zinc-400 truncate">{settingsData.division}</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/25'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-800/80">
          <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400 font-medium">Posición IMD</span>
              <span className="px-2 py-0.5 rounded bg-red-600/20 text-red-400 font-black">
                {ourRow?.position}º · {ourRow?.puntos} pts
              </span>
            </div>
            <p className="text-[11px] text-zinc-500">
              {ourRow?.pj} PJ · {ourRow?.pg} PG · {ourRow?.pe} PE · {ourRow?.pp} PP
            </p>
          </div>
        </div>
      </aside>

      {/* ====================================================================
          CONTENIDO PRINCIPAL
      ==================================================================== */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen pb-24 md:pb-8">
        <header className="sticky top-0 z-20 bg-[#09090b]/90 backdrop-blur-xl border-b border-zinc-800/80 px-4 sm:px-6 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="md:hidden shrink-0">
                <img
                  src="/escudo-los-tios.png"
                  alt="Escudo LOS TIOS FC"
                  className="w-10 h-10 rounded-full object-contain shrink-0 select-none"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-black tracking-wide text-white truncate">
                  {settingsData.displayName}
                </h2>
                <p className="text-[11px] sm:text-xs text-zinc-400 truncate font-medium">
                  {settingsData.division}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={settingsData.onzegolUrl}
                onClick={handleOpenOnzegol}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-white text-xs sm:text-sm font-bold shadow-lg shadow-red-600/30 transition-all"
              >
                <span>Abrir OnzeGol</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </header>

        <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 ${activeTab === 'squad' && squadViewMode === 'board' ? 'pt-2 md:pt-6 space-y-2 md:space-y-6' : 'pt-6 space-y-6'}`}>
          {/* ==============================================================
              1. INICIO
          ============================================================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {latestOurPlayedMatch && (
                <div
                  onClick={() => setSelectedMatchModal(latestOurPlayedMatch)}
                  className="bg-[#121215] border border-red-500/40 hover:border-red-500 rounded-2xl p-5 sm:p-6 relative overflow-hidden cursor-pointer transition-colors"
                >
                  <div className="absolute -top-16 -right-16 w-60 h-60 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 relative">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-red-600/15 text-red-400 border border-red-500/30">
                        <ClipboardCheck className="w-3.5 h-3.5" />
                        Último Resultado · Jornada {latestOurPlayedMatch.matchday}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                          latestOurPlayedMatchMvp
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                            : 'bg-zinc-900 text-amber-300 border-zinc-700'
                        }`}
                      >
                        {latestOurPlayedMatchMvp
                          ? `★ MVP: ${latestOurPlayedMatchMvp.name}`
                          : '⏳ MVP: Pendiente de decidir'}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-zinc-400">
                      {latestOurPlayedMatch.obs} {latestOurPlayedMatch.date} · {latestOurPlayedMatch.time}
                    </span>
                  </div>

                  <div className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-4 sm:p-5 relative">
                    <div className="flex items-center justify-between gap-3 text-center">
                      <div className="flex-1 flex flex-col items-center gap-2">
                        <TeamCrest
                          teamId={latestOurPlayedMatch.homeId}
                          name={getTeamName(latestOurPlayedMatch.homeId)}
                          className="w-12 h-12 sm:w-14 sm:h-14"
                          fallbackLabel={`${getTeamPosition(latestOurPlayedMatch.homeId)}º`}
                        />
                        <p
                          className={`text-sm sm:text-base font-black ${
                            latestOurPlayedMatch.homeId === 't1' ? 'text-red-400' : 'text-white'
                          }`}
                        >
                          {getTeamName(latestOurPlayedMatch.homeId)}
                        </p>
                      </div>

                      <div className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700 font-black text-2xl sm:text-3xl text-white">
                        {latestOurPlayedMatch.homeGoals} - {latestOurPlayedMatch.awayGoals}
                      </div>

                      <div className="flex-1 flex flex-col items-center gap-2">
                        <TeamCrest
                          teamId={latestOurPlayedMatch.awayId}
                          name={getTeamName(latestOurPlayedMatch.awayId)}
                          className="w-12 h-12 sm:w-14 sm:h-14"
                          fallbackLabel={`${getTeamPosition(latestOurPlayedMatch.awayId)}º`}
                        />
                        <p
                          className={`text-sm sm:text-base font-black ${
                            latestOurPlayedMatch.awayId === 't1' ? 'text-red-400' : 'text-white'
                          }`}
                        >
                          {getTeamName(latestOurPlayedMatch.awayId)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-zinc-400">
                        Goles: <strong className="text-zinc-200">{latestOurPlayedMatchSummary.scorers}</strong> · Asist.: <strong className="text-zinc-200">{latestOurPlayedMatchSummary.assisters}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPostMatchId(latestOurPlayedMatch.id);
                          setActiveTab('postmatch');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/15 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/30 font-bold transition-all cursor-pointer"
                      >
                        <span>Ver PostPartido</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Tarjeta Próximo Partido */}
                <div className="lg:col-span-7 bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute -top-14 -right-14 w-60 h-60 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-600/15 text-red-400 border border-red-500/30">
                          <Calendar className="w-3.5 h-3.5" />
                          Jornada {nextMatch?.matchday ?? 5} · PREPARTIDO
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          Próximo encuentro oficial
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 bg-zinc-900/90 border border-zinc-800 px-3 py-1 rounded-full">
                        <Clock className="w-3.5 h-3.5 text-red-500" />
                        {nextMatch?.obs} {nextMatch?.date} · {nextMatch?.time}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('squad');
                          setSquadViewMode('board');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-amber-500/20 to-red-600/25 hover:from-amber-500/35 hover:to-red-600/40 text-amber-200 border border-amber-400/50 shadow-md shadow-amber-950/20 transition-all cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>Simulador de Campo</span>
                        <span className="px-1.5 py-0.5 rounded bg-yellow-400 text-zinc-950 text-[9px] font-black leading-none">
                          NUEVO
                        </span>
                      </button>
                    </div>

                    {scoutingNotesData[nextMatch?.id] && (
                      <button
                        type="button"
                        onClick={() => {
                          setDossierSection('profile');
                          setActiveTab('dossier');
                        }}
                        className="w-full mb-4 rounded-xl border border-amber-500/35 bg-amber-500/10 hover:bg-amber-500/15 px-3.5 py-2.5 text-left text-xs font-bold text-amber-200 flex items-center justify-between gap-2 transition-all cursor-pointer"
                      >
                        <span className="truncate">
                          📡 Informe cruzado disponible ({scoutingNotesData[nextMatch.id].externalSource.origin}): avisos en defensa rival y portería
                        </span>
                        <span className="shrink-0 text-amber-300">Ver →</span>
                      </button>
                    )}

                    {/* Escudos y VS del próximo partido */}
                    {nextMatch && (
                      <div className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-4 sm:p-5 mb-4">
                        <div className="flex items-center justify-between gap-3 text-center">
                          <div className="flex-1 flex flex-col items-center gap-2">
                            <TeamCrest
                              teamId={nextMatch.homeId}
                              name={getTeamName(nextMatch.homeId)}
                              className="w-12 h-12 sm:w-14 sm:h-14"
                              fallbackLabel={`${getTeamPosition(nextMatch.homeId)}º`}
                            />
                            <p
                              className={`text-sm sm:text-base font-black ${
                                nextMatch.homeId === 't1' ? 'text-red-400' : 'text-white'
                              }`}
                            >
                              {getTeamName(nextMatch.homeId)}
                            </p>
                          </div>

                          <div className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700 font-black text-xl sm:text-2xl text-zinc-400">
                            VS
                          </div>

                          <div className="flex-1 flex flex-col items-center gap-2">
                            <TeamCrest
                              teamId={nextMatch.awayId}
                              name={getTeamName(nextMatch.awayId)}
                              className="w-12 h-12 sm:w-14 sm:h-14"
                              fallbackLabel={`${getTeamPosition(nextMatch.awayId)}º`}
                            />
                            <p
                              className={`text-sm sm:text-base font-black ${
                                nextMatch.awayId === 't1' ? 'text-red-400' : 'text-white'
                              }`}
                            >
                              {getTeamName(nextMatch.awayId)}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-center gap-1.5 text-xs text-zinc-400 text-center">
                          <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          <span>{nextMatch.venue}</span>
                        </div>
                      </div>
                    )}

                    {/* Partidos disputados pulsables (solo los 3 últimos) */}
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                        Últimos 3 partidos disputados (pulsa en uno para ver ficha e informe POSTPARTIDO)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {recentOurMatches.slice(-3).reverse().map((rm) => {
                          const isHome = rm.homeId === 't1';
                          const rivalName = isHome ? getTeamName(rm.awayId) : getTeamName(rm.homeId);
                          const ourG = isHome ? rm.homeGoals : rm.awayGoals;
                          const rivG = isHome ? rm.awayGoals : rm.homeGoals;
                          const badgeStyle =
                            ourG > rivG
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : ourG === rivG
                              ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                              : 'bg-red-500/15 text-red-400 border-red-500/30';
                          return (
                            <button
                              key={rm.id}
                              type="button"
                              onClick={() => setSelectedMatchModal(rm)}
                              className="text-left bg-zinc-950/90 hover:bg-zinc-900 border border-zinc-800 hover:border-red-500/60 rounded-xl px-3 py-2.5 flex items-center justify-between gap-2 text-xs transition-all cursor-pointer"
                            >
                              <div className="min-w-0">
                                <span className="text-[10px] text-zinc-500 block">
                                  J{rm.matchday} · {isHome ? 'Local' : 'Visitante'}
                                </span>
                                <span className="text-zinc-200 font-bold truncate block">
                                  {rivalName}
                                </span>
                              </div>
                              <span
                                className={`px-2 py-0.5 rounded border font-black shrink-0 ${badgeStyle}`}
                              >
                                {rm.homeGoals}-{rm.awayGoals}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-4 border-t border-zinc-800/80 text-xs">
                    <span className="text-zinc-400">Convocatoria y alineación interna en OnzeGol</span>
                    <a
                      href={settingsData.onzegolUrl}
                      onClick={handleOpenOnzegol}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/15 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/30 font-bold transition-all"
                    >
                      <span>Ver convocatoria en OnzeGol</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Mini-Clasificación IMD (Top 5) */}
                <div className="lg:col-span-5 bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-red-500" />
                        <h3 className="font-bold text-base text-white">Clasificación IMD (Top 5)</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('league')}
                        className="text-xs font-semibold text-red-400 hover:text-red-300"
                      >
                        Tabla completa →
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                            <th className="py-2 pl-2">Pos</th>
                            <th className="py-2">Equipo</th>
                            <th className="py-2 text-center">PJ</th>
                            <th className="py-2 text-center">DG</th>
                            <th className="py-2 pr-2 text-right">Pts</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/60 text-sm">
                          {standings.slice(0, 5).map((team, idx) => (
                            <tr
                              key={team.id}
                              className={
                                team.isOurs
                                  ? 'bg-red-600/20 text-white font-bold'
                                  : 'text-zinc-300 hover:bg-zinc-900/50'
                              }
                            >
                              <td className="py-2.5 pl-2">
                                <span
                                  className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold ${
                                    idx === 0
                                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                                      : team.isOurs
                                      ? 'bg-red-600 text-white'
                                      : 'bg-zinc-800/80 text-zinc-400'
                                  }`}
                                >
                                  {idx + 1}
                                </span>
                              </td>
                              <td className="py-2.5 truncate max-w-[175px]">
                                <div className="flex items-center gap-2">
                                  {teamCrests[team.id] && (
                                    <TeamCrest teamId={team.id} name={team.name} className="w-5 h-5" />
                                  )}
                                  <span className="truncate">{team.name}</span>
                                </div>
                              </td>
                              <td className="py-2.5 text-center text-zinc-400">{team.pj}</td>
                              <td className="py-2.5 text-center text-zinc-400">
                                {team.dg > 0 ? `+${team.dg}` : team.dg}
                              </td>
                              <td className="py-2.5 pr-2 text-right font-black text-white">
                                {team.puntos}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                    <span>
                      MVP Jornada {latestOurPlayedMatch?.matchday ?? latestPlayedMatchday}:{' '}
                      <strong className="text-amber-300">
                        {latestOurPlayedMatchMvp
                          ? `★ ${latestOurPlayedMatchMvp.name}`
                          : 'Pendiente de decisión'}
                      </strong>
                    </span>
                    <span className="text-zinc-300 font-semibold">
                      {ourRow?.pg}V · {ourRow?.pe}E · {ourRow?.pp}D
                    </span>
                  </div>
                </div>
              </div>

              {/* Líderes Estadísticos Reales */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
                    Líderes Estadísticos Reales · Plantilla
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('squad')}
                    className="text-xs font-semibold text-red-400 hover:text-red-300"
                  >
                    Ver los {playersData.length} jugadores →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div
                    onClick={() =>
                      realLeaders.pichichiFeatured &&
                      setSelectedPlayerModal(realLeaders.pichichiFeatured)
                    }
                    className="group relative cursor-pointer bg-[#121215] hover:border-red-500/50 border border-zinc-800/90 rounded-2xl p-4 pr-24 flex flex-col justify-between transition-all min-h-[104px] overflow-visible"
                  >
                    {realLeaders.pichichiFeatured && (
                      <div
                        className="absolute -top-4 right-1 w-24 h-28 overflow-hidden pointer-events-none"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                          maskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                        }}
                      >
                        <img
                          src={getPlayerImage(realLeaders.pichichiFeatured.id)}
                          alt={realLeaders.pichichiFeatured.name}
                          className="w-full h-[185%] max-w-none object-cover object-[50%_6%] scale-125 origin-top drop-shadow-[0_8px_14px_rgba(0,0,0,0.85)] group-hover:scale-[1.32] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="relative z-10 flex items-center gap-1.5 text-zinc-400 mb-2">
                      <Goal className="w-4 h-4 text-red-500 shrink-0" />
                      <span className="text-xs font-bold uppercase">Pichichi</span>
                    </div>
                    <div className="relative z-10">
                      <p className="text-2xl font-black text-white">{realLeaders.maxGoals} Goles</p>
                      <p className="text-xs text-red-400 font-semibold mt-1 leading-tight">
                        {realLeaders.pichichis.map((p) => p.name).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() =>
                      realLeaders.assisterFeatured &&
                      setSelectedPlayerModal(realLeaders.assisterFeatured)
                    }
                    className="group relative cursor-pointer bg-[#121215] hover:border-red-500/50 border border-zinc-800/90 rounded-2xl p-4 pr-24 flex flex-col justify-between transition-all min-h-[104px] overflow-visible"
                  >
                    {realLeaders.assisterFeatured && (
                      <div
                        className="absolute -top-4 right-1 w-24 h-28 overflow-hidden pointer-events-none"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                          maskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                        }}
                      >
                        <img
                          src={getPlayerImage(realLeaders.assisterFeatured.id)}
                          alt={realLeaders.assisterFeatured.name}
                          className="w-full h-[185%] max-w-none object-cover object-[50%_6%] scale-125 origin-top drop-shadow-[0_8px_14px_rgba(0,0,0,0.85)] group-hover:scale-[1.32] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="relative z-10 flex items-center gap-1.5 text-zinc-400 mb-2">
                      <Footprints className="w-4 h-4 text-red-500 shrink-0" />
                      <span className="text-xs font-bold uppercase">Asist.</span>
                    </div>
                    <div className="relative z-10">
                      <p className="text-2xl font-black text-white">{realLeaders.maxAssists} Asist.</p>
                      <p className="text-xs text-red-400 font-semibold mt-1 leading-tight">
                        {realLeaders.topAssisters.map((p) => p.name).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() =>
                      realLeaders.mvpFeatured && setSelectedPlayerModal(realLeaders.mvpFeatured)
                    }
                    className="group relative cursor-pointer bg-[#121215] hover:border-amber-500/50 border border-zinc-800/90 rounded-2xl p-4 pr-24 flex flex-col justify-between transition-all min-h-[104px] overflow-visible"
                  >
                    {realLeaders.mvpFeatured && (
                      <div
                        className="absolute -top-4 right-1 w-24 h-28 overflow-hidden pointer-events-none"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                          maskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                        }}
                      >
                        <img
                          src={getPlayerImage(realLeaders.mvpFeatured.id)}
                          alt={realLeaders.mvpFeatured.name}
                          className="w-full h-[185%] max-w-none object-cover object-[50%_6%] scale-125 origin-top drop-shadow-[0_8px_14px_rgba(0,0,0,0.85)] group-hover:scale-[1.32] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="relative z-10 flex items-center gap-1.5 text-zinc-400 mb-2">
                      <Star className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="text-xs font-bold uppercase">Más MVP</span>
                    </div>
                    <div className="relative z-10">
                      <p className="text-2xl font-black text-white">{realLeaders.maxMvp} MVP</p>
                      <p className="text-xs text-amber-400 font-semibold mt-1 leading-tight">
                        {realLeaders.topMvps.map((p) => p.name).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() =>
                      realLeaders.yellowFeatured &&
                      setSelectedPlayerModal(realLeaders.yellowFeatured)
                    }
                    className="group relative cursor-pointer bg-[#121215] hover:border-amber-400/50 border border-zinc-800/90 rounded-2xl p-4 pr-24 flex flex-col justify-between transition-all min-h-[104px] overflow-visible"
                  >
                    {realLeaders.yellowFeatured && (
                      <div
                        className="absolute -top-4 right-1 w-24 h-28 overflow-hidden pointer-events-none"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                          maskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                        }}
                      >
                        <img
                          src={getPlayerImage(realLeaders.yellowFeatured.id)}
                          alt={realLeaders.yellowFeatured.name}
                          className="w-full h-[185%] max-w-none object-cover object-[50%_6%] scale-125 origin-top drop-shadow-[0_8px_14px_rgba(0,0,0,0.85)] group-hover:scale-[1.32] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="relative z-10 flex items-center gap-1.5 text-zinc-400 mb-2">
                      <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="text-xs font-bold uppercase">Tarjetas</span>
                    </div>
                    <div className="relative z-10">
                      <p className="text-2xl font-black text-white">
                        {realLeaders.maxYellow} Amarillas
                      </p>
                      <p className="text-xs text-zinc-300 font-semibold mt-1 leading-tight">
                        {realLeaders.topYellow.map((p) => p.name).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => realLeaders.goalkeeper && setSelectedPlayerModal(realLeaders.goalkeeper)}
                    className="group relative cursor-pointer bg-[#121215] hover:border-red-500/50 border border-zinc-800/90 rounded-2xl p-4 pr-24 flex flex-col justify-between transition-all min-h-[104px] overflow-visible"
                  >
                    {realLeaders.goalkeeper && (
                      <div
                        className="absolute -top-4 right-1 w-24 h-28 overflow-hidden pointer-events-none"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                          maskImage:
                            'linear-gradient(to bottom, black 62%, transparent 96%)',
                        }}
                      >
                        <img
                          src={getPlayerImage(realLeaders.goalkeeper.id)}
                          alt={realLeaders.goalkeeper.name}
                          className="w-full h-[185%] max-w-none object-cover object-[50%_6%] scale-125 origin-top drop-shadow-[0_8px_14px_rgba(0,0,0,0.85)] group-hover:scale-[1.32] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="relative z-10 flex items-center gap-1.5 text-zinc-400 mb-2">
                      <Shield className="w-4 h-4 text-red-500 shrink-0" />
                      <span className="text-xs font-bold uppercase">Portería</span>
                    </div>
                    <div className="relative z-10">
                      <p className="text-2xl font-black text-white">
                        {realLeaders.goalkeeper?.conceded ?? 0} Enc.
                      </p>
                      <p className="text-xs text-zinc-300 font-semibold mt-1 leading-tight">
                        {realLeaders.goalkeeper?.name} ({realLeaders.goalkeeper?.pj ?? 0} PJ)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              2. POSTPARTIDO (CRÓNICA, LA PIZARRA DEL MÍSTER Y ESTADÍSTICAS)
          ============================================================== */}
          {activeTab === 'postmatch' && activePostMatchAnalysis && (
            <div className="space-y-6">
              {/* Cabecera y selector de jornada disputada */}
              <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        CENTRO DE ANÁLISIS POSTPARTIDO
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-zinc-900 text-zinc-300 border border-zinc-700">
                        {recentOurMatches.length} partidos disputados
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      Crónica, La Pizarra del Míster y Acta del Encuentro
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Selecciona cualquiera de los encuentros disputados por LOS TIOS FC para leer
                      la crónica completa, la valoración del entrenador Antonio Mayo y el acta individual.
                    </p>
                  </div>

                  {/* Selector de partidos disputados */}
                  <div className="flex flex-wrap items-center gap-2">
                    {[...recentOurMatches].reverse().map((m) => {
                      const active = m.id === activePostMatchAnalysis.matchObj.id;
                      const isHome = m.homeId === 't1';
                      const oppName = isHome ? getTeamName(m.awayId) : getTeamName(m.homeId);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSelectedPostMatchId(m.id)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all text-left cursor-pointer ${
                            active
                              ? 'bg-red-600 text-white border-red-500 shadow-lg shadow-red-600/25'
                              : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                          }`}
                        >
                          <span className="block text-[10px] opacity-80">
                            J{m.matchday} · {m.homeGoals}-{m.awayGoals}
                          </span>
                          <span className="truncate block max-w-[130px]">{oppName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Marcador oficial + Estado MVP */}
              <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-red-600/15 text-red-400 border border-red-500/30">
                      Jornada {activePostMatchAnalysis.matchObj.matchday} ·{' '}
                      {activePostMatchAnalysis.resultLabel}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        activePostMatchAnalysis.mvpPlayer
                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                          : 'bg-zinc-900 text-amber-300 border-zinc-700'
                      }`}
                    >
                      {activePostMatchAnalysis.mvpPlayer
                        ? `★ MVP del Partido: ${activePostMatchAnalysis.mvpPlayer.name}`
                        : '⏳ MVP: Pendiente de decisión (en un par de días)'}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-zinc-400">
                    {activePostMatchAnalysis.matchObj.obs} {activePostMatchAnalysis.matchObj.date} ·{' '}
                    {activePostMatchAnalysis.matchObj.time}
                  </span>
                </div>

                <div className="bg-zinc-950/95 border border-zinc-800 rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-4 text-center">
                    <div className="flex-1 flex flex-col items-center gap-2">
                      <TeamCrest
                        teamId={activePostMatchAnalysis.matchObj.homeId}
                        name={getTeamName(activePostMatchAnalysis.matchObj.homeId)}
                        className="w-16 h-16"
                        fallbackLabel={`${getTeamPosition(activePostMatchAnalysis.matchObj.homeId)}º`}
                      />
                      <div>
                        <p
                          className={`text-sm sm:text-lg font-black ${
                            activePostMatchAnalysis.matchObj.homeId === 't1'
                              ? 'text-red-400'
                              : 'text-white'
                          }`}
                        >
                          {getTeamName(activePostMatchAnalysis.matchObj.homeId)}
                        </p>
                        <span className="text-[11px] text-zinc-500 uppercase">Local</span>
                      </div>
                    </div>

                    <div className="px-5 py-3 rounded-2xl bg-zinc-900 border border-zinc-700 font-black text-2xl sm:text-3xl text-white">
                      {activePostMatchAnalysis.matchObj.homeGoals} -{' '}
                      {activePostMatchAnalysis.matchObj.awayGoals}
                    </div>

                    <div className="flex-1 flex flex-col items-center gap-2">
                      <TeamCrest
                        teamId={activePostMatchAnalysis.matchObj.awayId}
                        name={getTeamName(activePostMatchAnalysis.matchObj.awayId)}
                        className="w-16 h-16"
                        fallbackLabel={`${getTeamPosition(activePostMatchAnalysis.matchObj.awayId)}º`}
                      />
                      <div>
                        <p
                          className={`text-sm sm:text-lg font-black ${
                            activePostMatchAnalysis.matchObj.awayId === 't1'
                              ? 'text-red-400'
                              : 'text-white'
                          }`}
                        >
                          {getTeamName(activePostMatchAnalysis.matchObj.awayId)}
                        </p>
                        <span className="text-[11px] text-zinc-500 uppercase">Visitante</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-center gap-1.5 text-xs text-zinc-400 text-center">
                    <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{activePostMatchAnalysis.matchObj.venue}</span>
                  </div>
                </div>

                {/* KPIs rápidos del encuentro */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5">
                    <span className="text-[10px] font-bold uppercase text-zinc-500 block">
                      Goles LOS TIOS
                    </span>
                    <span className="text-2xl font-black text-emerald-400 mt-0.5 block">
                      {activePostMatchAnalysis.ourGoals}
                    </span>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5">
                    <span className="text-[10px] font-bold uppercase text-zinc-500 block">
                      Goles Encajados
                    </span>
                    <span className="text-2xl font-black text-red-400 mt-0.5 block">
                      {activePostMatchAnalysis.rivalGoals}
                    </span>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5">
                    <span className="text-[10px] font-bold uppercase text-zinc-500 block">
                      Asistencias
                    </span>
                    <span className="text-2xl font-black text-sky-400 mt-0.5 block">
                      {activePostMatchAnalysis.totalMatchAssists}
                    </span>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5">
                    <span className="text-[10px] font-bold uppercase text-zinc-500 block">
                      Tarjetas / Exp.
                    </span>
                    <span className="text-2xl font-black text-amber-300 mt-0.5 block">
                      {activePostMatchAnalysis.totalMatchYellows}
                      {activePostMatchAnalysis.totalMatchReds > 0 && (
                        <span className="text-sm font-black text-red-400 ml-1.5">
                          ({activePostMatchAnalysis.totalMatchReds} 🟥)
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 bg-zinc-950 border border-zinc-800 rounded-xl p-3.5">
                    <span className="text-[10px] font-bold uppercase text-zinc-500 block">
                      Convocados
                    </span>
                    <span className="text-2xl font-black text-white mt-0.5 block">
                      {activePostMatchAnalysis.rawStats.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* ============================================================
                  BLOQUE DESTACADO: 🎙️ LA PIZARRA DEL MÍSTER (ANTONIO MAYO)
              ============================================================ */}
              {activePostMatchAnalysis.postReport?.misterBoard ? (
                <div className="bg-gradient-to-br from-[#181316] via-[#121215] to-[#141418] border border-red-500/45 rounded-2xl p-5 sm:p-6 space-y-5 relative overflow-hidden shadow-xl shadow-red-950/15">
                  <div className="absolute -top-20 -right-20 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/90 pb-4 relative">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0">
                        <Mic className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base sm:text-lg font-black text-white tracking-tight">
                            🎙️ La Pizarra del Míster
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-red-600 text-white">
                            {activePostMatchAnalysis.postReport.misterBoard.coach ||
                              settingsData.coachName}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-red-600/20 text-red-300 border border-red-500/30">
                            {activePostMatchAnalysis.postReport.misterBoard.sourceNote
                              ? `Mensajes escritos del míster · Jornada ${activePostMatchAnalysis.matchObj.matchday}`
                              : `Audio del entrenador · Jornada ${activePostMatchAnalysis.matchObj.matchday}`}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {activePostMatchAnalysis.postReport.misterBoard.sourceNote
                            ? `${activePostMatchAnalysis.postReport.misterBoard.sourceNote} · ${
                                activePostMatchAnalysis.postReport.misterBoard.coach ||
                                settingsData.coachName
                              }`
                            : `Análisis postpartido y claves tácticas de ${
                                activePostMatchAnalysis.postReport.misterBoard.coach ||
                                settingsData.coachName
                              }`}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Titular principal del entrenador */}
                  <div className="bg-zinc-950/90 border-l-4 border-red-500 rounded-r-xl p-4 relative">
                    <span className="text-[10px] font-black uppercase tracking-wider text-red-400 block mb-1">
                      Mensaje principal ·{' '}
                      {activePostMatchAnalysis.postReport.misterBoard.coach ||
                        settingsData.coachName}
                    </span>
                    <p className="text-sm sm:text-base font-black text-white leading-snug italic">
                      {activePostMatchAnalysis.postReport.misterBoard.headline}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 relative">
                    {/* Declaraciones textuales */}
                    <div className="lg:col-span-7 space-y-2.5">
                      <span className="text-[11px] font-black uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                        <Quote className="w-3.5 h-3.5" />
                        <span>
                          Declaraciones de{' '}
                          {activePostMatchAnalysis.postReport.misterBoard.coach ||
                            settingsData.coachName}
                        </span>
                      </span>
                      <div className="space-y-2.5">
                        {activePostMatchAnalysis.postReport.misterBoard.quotes.map((q, i) => (
                          <div
                            key={i}
                            className="bg-zinc-950/85 border border-zinc-800/90 rounded-xl p-3.5 text-xs sm:text-[13px] text-zinc-200 leading-relaxed"
                          >
                            {q}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Puntos clave de pizarra */}
                    <div className="lg:col-span-5 space-y-2.5">
                      <span className="text-[11px] font-black uppercase tracking-wider text-amber-400 block">
                        Puntos clave tácticos de la jornada
                      </span>
                      <div className="bg-zinc-950/85 border border-zinc-800/90 rounded-xl p-4 space-y-3">
                        {activePostMatchAnalysis.postReport.misterBoard.keyTakeaways.map(
                          (point, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-200">
                              <span className="w-5 h-5 rounded-md bg-red-600/20 border border-red-500/40 text-red-400 font-black text-[11px] inline-flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span className="leading-relaxed">{point}</span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 shrink-0">
                      <Mic className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-black text-white">
                        🎙️ La Pizarra del Míster · Jornada {activePostMatchAnalysis.matchObj.matchday}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1">
                        Aún no se han recibido los audios ni la crónica postpartido de{' '}
                        <strong className="text-zinc-200">{settingsData.coachName}</strong> para
                        este encuentro. Se publicarán aquí en cuanto estén disponibles.
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold shrink-0 self-start sm:self-auto">
                    Pendiente de audios del míster
                  </span>
                </div>
              )}

              {/* Crónica Postpartido + Auditoría Prepartido vs Realidad */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-bold text-white">
                      Crónica Oficial y Claves Postpartido
                    </h4>
                    {activePostMatchAnalysis.ourTableRowAtMd && (
                      <span className="px-2.5 py-1 rounded-lg bg-red-600/15 border border-red-500/30 text-red-400 text-xs font-black">
                        Tras J{activePostMatchAnalysis.matchObj.matchday}:{' '}
                        {activePostMatchAnalysis.ourTableRowAtMd.position}º ·{' '}
                        {activePostMatchAnalysis.ourTableRowAtMd.puntos} pts
                      </span>
                    )}
                  </div>

                  {!activePostMatchAnalysis.postReport && (
                    <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 text-xs text-zinc-400 space-y-1.5">
                      <p className="font-bold text-zinc-200">
                        Crónica pendiente de redacción tras los audios de {settingsData.coachName}
                      </p>
                      <p>
                        El acta oficial con los convocados, los 4 goles encajados por Iván, la
                        amarilla de Isra y la expulsión por doble amarilla de Esteban ya está
                        registrada abajo.
                      </p>
                    </div>
                  )}

                  {activePostMatchAnalysis.postReport?.chronicle && (
                    <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 space-y-2.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">
                        Crónica del encuentro · Jornada {activePostMatchAnalysis.matchObj.matchday}
                      </span>
                      <p className="text-xs sm:text-[13px] text-zinc-200 leading-relaxed">
                        {activePostMatchAnalysis.postReport.chronicle}
                      </p>
                    </div>
                  )}

                  {activePostMatchAnalysis.postReport && (
                    <div className="bg-zinc-950/90 border border-emerald-500/30 rounded-xl p-4 space-y-2 text-xs">
                      <p className="text-zinc-200 leading-relaxed">
                        {activePostMatchAnalysis.postReport.automaticConclusion}
                      </p>
                      <p className="text-emerald-400 font-bold">
                        {activePostMatchAnalysis.postReport.standingsConsequence}
                      </p>
                    </div>
                  )}

                  {activePostMatchAnalysis.postReport?.tacticalNotes && (
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                        Desglose táctico del encuentro
                      </span>
                      <ul className="space-y-2 text-xs text-zinc-200">
                        {activePostMatchAnalysis.postReport.tacticalNotes.map((note, idx) => (
                          <li
                            key={idx}
                            className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-3 flex items-start gap-2.5"
                          >
                            <span className="w-2 h-2 rounded-full bg-red-500 mt-1 shrink-0" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Comparativa Previa vs Realidad */}
                <div className="lg:col-span-5 bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                  <h4 className="text-base font-bold text-white">
                    Auditoría Prepartido vs Resultado Real
                  </h4>
                  {activePostMatchAnalysis.preReport ? (
                    <div className="space-y-3 text-xs">
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase text-zinc-500 block">
                          Probabilidades estimadas antes del partido
                        </span>
                        <div className="grid grid-cols-3 gap-2 text-center pt-1">
                          <div className="bg-zinc-900 rounded-lg p-2">
                            <span className="text-[10px] text-zinc-400 block">Victoria</span>
                            <span className="text-sm font-black text-emerald-400">
                              {activePostMatchAnalysis.preReport.probabilities.win}%
                            </span>
                          </div>
                          <div className="bg-zinc-900 rounded-lg p-2">
                            <span className="text-[10px] text-zinc-400 block">Empate</span>
                            <span className="text-sm font-black text-zinc-200">
                              {activePostMatchAnalysis.preReport.probabilities.draw}%
                            </span>
                          </div>
                          <div className="bg-zinc-900 rounded-lg p-2">
                            <span className="text-[10px] text-zinc-400 block">Derrota</span>
                            <span className="text-sm font-black text-red-400">
                              {activePostMatchAnalysis.preReport.probabilities.loss}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-2">
                        <span className="text-[10px] font-bold uppercase text-zinc-500 block">
                          Goles esperados (xG) vs Marcador oficial
                        </span>
                        <div className="flex items-center justify-between text-zinc-300">
                          <span>xG Previsto (Local - Visitante):</span>
                          <strong className="text-white">
                            {activePostMatchAnalysis.preReport.expectedGoals.home} -{' '}
                            {activePostMatchAnalysis.preReport.expectedGoals.away}
                          </strong>
                        </div>
                        <div className="flex items-center justify-between text-zinc-300">
                          <span>Marcador Real (Local - Visitante):</span>
                          <strong className="text-emerald-400">
                            {activePostMatchAnalysis.matchObj.homeGoals} -{' '}
                            {activePostMatchAnalysis.matchObj.awayGoals}
                          </strong>
                        </div>
                        <div className="flex items-center justify-between text-zinc-300 pt-1 border-t border-zinc-800/80">
                          <span>Goles totales combinados:</span>
                          <strong className="text-white">
                            {activePostMatchAnalysis.matchObj.homeGoals +
                              activePostMatchAnalysis.matchObj.awayGoals}{' '}
                            reales vs{' '}
                            {(
                              activePostMatchAnalysis.preReport.expectedGoals.home +
                              activePostMatchAnalysis.preReport.expectedGoals.away
                            ).toFixed(1)}{' '}
                            xG
                          </strong>
                        </div>
                      </div>

                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 text-zinc-400">
                        <span className="text-[10px] font-bold uppercase text-zinc-500 block mb-1">
                          Contexto previo archivado ({activePostMatchAnalysis.preReport.generatedAt})
                        </span>
                        <p>{activePostMatchAnalysis.preReport.keyContext}</p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-zinc-500">
                      Sin informe previo registrado para este encuentro.
                    </p>
                  )}
                </div>
              </div>

              {/* Tabla completa de rendimiento individual en el partido */}
              <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-white">
                      Acta Individual Completa · Convocatoria ({activePostMatchAnalysis.rawStats.length} jugadores)
                    </h4>
                    <p className="text-xs text-zinc-400">
                      Pulsa en cualquier jugador para abrir su historial completo de temporada
                    </p>
                  </div>
                  {!activePostMatchAnalysis.mvpPlayer && (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                      MVP sin asignar todavía (se decide en un par de días)
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                        <th className="py-2.5 pl-3">Jugador</th>
                        <th className="py-2.5">Demarcación</th>
                        <th className="py-2.5 text-center">Goles</th>
                        <th className="py-2.5 text-center">Asist.</th>
                        <th className="py-2.5 text-center">Tarjetas</th>
                        <th className="py-2.5 text-center">Paradas / Enc.</th>
                        <th className="py-2.5 pr-3 text-right">Estado / MVP</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60 text-sm">
                      {activePostMatchAnalysis.rawStats.map((item) => (
                        <tr
                          key={item.playerId}
                          onClick={() => setSelectedPlayerModal(item.player)}
                          className="hover:bg-zinc-900/70 cursor-pointer transition-colors"
                        >
                          <td className="py-3 pl-3 font-bold text-white">
                            <div className="flex items-center gap-2">
                              {item.player.number != null && (
                                <span className="inline-flex items-center justify-center min-w-[26px] px-1.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-700 text-[11px] font-black text-red-400">
                                  #{item.player.number}
                                </span>
                              )}
                              <span>{item.player.name}</span>
                            </div>
                          </td>
                          <td className="py-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${getRoleBadgeStyle(
                                item.player.role
                              )}`}
                            >
                              {item.player.role}
                            </span>
                          </td>
                          <td className="py-3 text-center font-black text-emerald-400">
                            {item.goals > 0 ? `⚽ ${item.goals}` : '0'}
                          </td>
                          <td className="py-3 text-center font-bold text-sky-400">
                            {item.assists > 0 ? item.assists : '0'}
                          </td>
                          <td className="py-3 text-center">
                            {item.red ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-black">
                                🟨🟨🟥 Doble amarilla
                              </span>
                            ) : item.yellow > 0 ? (
                              <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 text-xs font-bold">
                                🟨 {item.yellow}
                              </span>
                            ) : (
                              <span className="text-zinc-600">0</span>
                            )}
                          </td>
                          <td className="py-3 text-center text-zinc-300">
                            {item.saves > 0
                              ? `🧤 ${item.saves}`
                              : item.conceded > 0
                              ? `${item.conceded} enc.`
                              : '–'}
                          </td>
                          <td className="py-3 pr-3 text-right">
                            {item.mvp ? (
                              <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black">
                                ★ MVP
                              </span>
                            ) : item.red ? (
                              <span className="text-xs font-bold text-red-400">Expulsado</span>
                            ) : !activePostMatchAnalysis.mvpPlayer ? (
                              <span className="text-xs text-zinc-400">Jugó (MVP pend.)</span>
                            ) : (
                              <span className="text-xs text-zinc-500">Convocado</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              3. DOSSIER DEL PRÓXIMO RIVAL
          ============================================================== */}
          {activeTab === 'dossier' && rivalRow && ourRow && (
            <div className="space-y-6">
              <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-red-600/20 text-red-400 border border-red-500/30">
                        DOSSIER DEL PARTIDO · JORNADA {nextMatch?.matchday ?? 5}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        PREPARTIDO
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      LOS TIOS FC vs {rivalRow.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      {nextMatch?.obs} {nextMatch?.date} · {nextMatch?.time} · {nextMatch?.venue}
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-2 bg-zinc-950/90 border border-zinc-800 rounded-2xl p-3 text-center shrink-0">
                    <div>
                      <span className="text-[10px] uppercase text-zinc-500 block">Pos Rival</span>
                      <span className="text-base font-black text-white">{rivalRow.position}º</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-zinc-500 block">Puntos</span>
                      <span className="text-base font-black text-red-400">{rivalRow.puntos}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-zinc-500 block">TF : TC</span>
                      <span className="text-sm font-black text-zinc-200">
                        {rivalRow.tf}:{rivalRow.tc}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-zinc-500 block">Racha</span>
                      <span className="text-sm font-black text-emerald-400">
                        {computeStreakMetrics(rivalRow.form).currentLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-4 mt-4 border-t border-zinc-800/80">
                  {[
                    { id: 'overview', label: 'Rival y Evolución', icon: TrendingUp },
                    { id: 'common', label: 'Rivales Comunes', icon: Scale },
                    { id: 'compare', label: 'Comparativa Directa', icon: BarChart3 },
                    { id: 'profile', label: 'Perfil y Predicción', icon: Sparkles },
                    { id: 'simulator', label: 'Simulador Tabla', icon: Sliders },
                    { id: 'reports', label: 'Informes Pre/Post', icon: FileText },
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const active = dossierSection === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setDossierSection(tab.id)}
                        className={`w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold text-center leading-tight transition-all cursor-pointer ${
                          active
                            ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                            : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                        }`}
                      >
                        <TabIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {dossierSection === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-6 bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
                      Ficha General y Estado de Forma · {rivalRow.name}
                    </h4>

                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 text-center">
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">PJ</span>
                        <span className="text-base font-black text-white">{rivalRow.pj}</span>
                      </div>
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">PG</span>
                        <span className="text-base font-black text-emerald-400">{rivalRow.pg}</span>
                      </div>
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">PE</span>
                        <span className="text-base font-black text-zinc-300">{rivalRow.pe}</span>
                      </div>
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">PP</span>
                        <span className="text-base font-black text-red-400">{rivalRow.pp}</span>
                      </div>
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">DG</span>
                        <span className="text-base font-black text-white">
                          {rivalRow.dg > 0 ? `+${rivalRow.dg}` : rivalRow.dg}
                        </span>
                      </div>
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">PTS</span>
                        <span className="text-base font-black text-red-400">{rivalRow.puntos}</span>
                      </div>
                    </div>

                    <div className="bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-400 font-semibold">Últimos resultados</span>
                        <div className="flex items-center gap-1">
                          {(rivalRow.form || []).slice(-5).map((res, idx) => renderFormPill(res, idx))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-800/70 text-xs">
                        <div>
                          <span className="text-zinc-500 block">Media tantos a favor</span>
                          <span className="text-sm font-bold text-white">
                            {(rivalRow.tf / Math.max(1, rivalRow.pj)).toFixed(2)} TF/PJ
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Media tantos en contra</span>
                          <span className="text-sm font-bold text-zinc-300">
                            {(rivalRow.tc / Math.max(1, rivalRow.pj)).toFixed(2)} TC/PJ
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 block">
                        Historial de partidos disputados
                      </span>
                      {rivalPlayedHistory.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between bg-zinc-950 border border-zinc-800/70 rounded-xl px-3 py-2 text-xs"
                        >
                          <div className="min-w-0">
                            <span className="text-zinc-500 mr-1.5">J{item.matchday}</span>
                            <span className="font-bold text-zinc-200">
                              {item.isHome
                                ? `${rivalRow.name} vs ${item.rivalName}`
                                : `${item.rivalName} vs ${rivalRow.name}`}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-black text-white">
                              {item.homeGoals} - {item.awayGoals}
                            </span>
                            {renderFormPill(item.result, item.matchday)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-6 bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
                      Rendimiento Local / Visitante y Evolución
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-1">
                        <span className="text-[11px] font-bold uppercase text-zinc-400">
                          Como Local
                        </span>
                        <p className="text-lg font-black text-white">
                          {rivalRow.homeRecord.pts} pts{' '}
                          <span className="text-xs font-semibold text-zinc-400">
                            ({rivalRow.homeRecord.pj} PJ)
                          </span>
                        </p>
                        <p className="text-xs text-zinc-400">
                          {rivalRow.homeRecord.pg}PG · {rivalRow.homeRecord.pe}PE ·{' '}
                          {rivalRow.homeRecord.pp}PP · {rivalRow.homeRecord.tf} TF /{' '}
                          {rivalRow.homeRecord.tc} TC
                        </p>
                      </div>

                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-1">
                        <span className="text-[11px] font-bold uppercase text-zinc-400">
                          Como Visitante
                        </span>
                        <p className="text-lg font-black text-white">
                          {rivalRow.awayRecord.pts} pts{' '}
                          <span className="text-xs font-semibold text-zinc-400">
                            ({rivalRow.awayRecord.pj} PJ)
                          </span>
                        </p>
                        <p className="text-xs text-zinc-400">
                          {rivalRow.awayRecord.pg}PG · {rivalRow.awayRecord.pe}PE ·{' '}
                          {rivalRow.awayRecord.pp}PP · {rivalRow.awayRecord.tf} TF /{' '}
                          {rivalRow.awayRecord.tc} TC
                        </p>
                      </div>
                    </div>

                    <MatchdayEvolutionChart
                      matchdays={playedMatchdays}
                      metric={dossierChartMetric}
                      onChangeMetric={setDossierChartMetric}
                      title="Evolución jornada a jornada (reconstruida)"
                      subtitle={`Comparativa entre ${rivalRow.name} y LOS TIOS FC`}
                      seriesList={[
                        {
                          id: rivalRow.id,
                          label: rivalRow.name,
                          color: '#f59e0b',
                          highlight: true,
                          values: rivalHistorySeries.map((s) => s[dossierChartMetric]),
                        },
                        {
                          id: 't1',
                          label: 'LOS TIOS FC',
                          color: '#ef4444',
                          highlight: true,
                          values: ourHistorySeries.map((s) => s[dossierChartMetric]),
                        },
                      ]}
                    />
                  </div>
                </div>
              )}

              {dossierSection === 'common' && (
                <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white">
                        Rivales Comunes · LOS TIOS FC vs {rivalRow.name}
                      </h4>
                      <p className="text-xs text-zinc-400">
                        Equipos que ya se han enfrentado tanto a LOS TIOS FC como a {rivalRow.name}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-300 self-start sm:self-auto">
                      {commonOpponentsAnalysis.summary.count} rivales comunes
                    </span>
                  </div>

                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-amber-200">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <p>
                      Muestra reducida ({commonOpponentsAnalysis.summary.count}{' '}
                      {commonOpponentsAnalysis.summary.count === 1
                        ? 'rival común'
                        : 'rivales comunes'}
                      ). Un resultado aislado o en distinto escenario (local/visitante) no permite
                      conclusiones absolutas.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-zinc-950 border border-red-500/30 rounded-xl p-4 space-y-1">
                      <span className="text-xs font-black text-red-400 uppercase">
                        LOS TIOS FC en rivales comunes
                      </span>
                      <p className="text-xl font-black text-white">
                        {commonOpponentsAnalysis.summary.ourPts} pts
                      </p>
                      <p className="text-xs text-zinc-400">
                        {commonOpponentsAnalysis.summary.ourW}PG ·{' '}
                        {commonOpponentsAnalysis.summary.ourD}PE ·{' '}
                        {commonOpponentsAnalysis.summary.ourL}PP ·{' '}
                        {commonOpponentsAnalysis.summary.ourGF} TF /{' '}
                        {commonOpponentsAnalysis.summary.ourGC} TC
                      </p>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-1">
                      <span className="text-xs font-black text-amber-400 uppercase">
                        {rivalRow.name} en rivales comunes
                      </span>
                      <p className="text-xl font-black text-white">
                        {commonOpponentsAnalysis.summary.rivalPts} pts
                      </p>
                      <p className="text-xs text-zinc-400">
                        {commonOpponentsAnalysis.summary.rivalW}PG ·{' '}
                        {commonOpponentsAnalysis.summary.rivalD}PE ·{' '}
                        {commonOpponentsAnalysis.summary.rivalL}PP ·{' '}
                        {commonOpponentsAnalysis.summary.rivalGF} TF /{' '}
                        {commonOpponentsAnalysis.summary.rivalGC} TC
                      </p>
                    </div>
                  </div>

                  {commonOpponentsAnalysis.items.length === 0 ? (
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 text-center text-xs text-zinc-400">
                      Todavía no hay rivales comunes disputados entre ambos equipos.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {commonOpponentsAnalysis.items.map((item) => (
                        <div
                          key={item.opponentId}
                          className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <span className="text-[11px] font-bold uppercase text-zinc-500 block">
                              Rival común
                            </span>
                            <h5 className="text-base font-black text-white">{item.opponentName}</h5>
                            <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold bg-zinc-900 border border-zinc-700 text-zinc-200">
                              Mejor balance: {item.betterTeam}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:min-w-[420px] text-xs">
                            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-3">
                              <span className="text-[10px] font-bold uppercase text-red-400 block">
                                LOS TIOS FC (J{item.ours.matchday} ·{' '}
                                {item.ours.isHome ? 'Local' : 'Visit.'})
                              </span>
                              <p className="text-sm font-black text-white mt-0.5">
                                {item.ours.homeGoals} - {item.ours.awayGoals} ({item.ours.pts} pts ·
                                DG {item.ourDiff > 0 ? `+${item.ourDiff}` : item.ourDiff})
                              </p>
                            </div>

                            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-3">
                              <span className="text-[10px] font-bold uppercase text-amber-400 block">
                                {rivalRow.name} (J{item.rival.matchday} ·{' '}
                                {item.rival.isHome ? 'Local' : 'Visit.'})
                              </span>
                              <p className="text-sm font-black text-white mt-0.5">
                                {item.rival.homeGoals} - {item.rival.awayGoals} ({item.rival.pts}{' '}
                                pts · DG {item.rivalDiff > 0 ? `+${item.rivalDiff}` : item.rivalDiff})
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {dossierSection === 'compare' && (
                <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">
                      Comparativa Directa · LOS TIOS FC vs {rivalRow.name}
                    </h4>
                    <p className="text-xs text-zinc-400">
                      Se resalta en cada fila el registro numéricamente favorable en el indicador
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[540px]">
                      <thead>
                        <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                          <th className="py-3 pl-3">Indicador</th>
                          <th className="py-3 text-center text-red-400">LOS TIOS FC</th>
                          <th className="py-3 pr-3 text-center text-amber-400">{rivalRow.name}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/70 text-sm">
                        {[
                          {
                            label: 'Posición',
                            ourVal: `${ourRow.position}º`,
                            rivVal: `${rivalRow.position}º`,
                            winner:
                              ourRow.position < rivalRow.position
                                ? 'our'
                                : rivalRow.position < ourRow.position
                                ? 'riv'
                                : 'tie',
                          },
                          {
                            label: 'Puntos',
                            ourVal: ourRow.puntos,
                            rivVal: rivalRow.puntos,
                            winner:
                              ourRow.puntos > rivalRow.puntos
                                ? 'our'
                                : rivalRow.puntos > ourRow.puntos
                                ? 'riv'
                                : 'tie',
                          },
                          {
                            label: 'PG / PE / PP',
                            ourVal: `${ourRow.pg}PG · ${ourRow.pe}PE · ${ourRow.pp}PP`,
                            rivVal: `${rivalRow.pg}PG · ${rivalRow.pe}PE · ${rivalRow.pp}PP`,
                            winner:
                              ourRow.pg > rivalRow.pg
                                ? 'our'
                                : rivalRow.pg > ourRow.pg
                                ? 'riv'
                                : 'tie',
                          },
                          {
                            label: 'Tantos a favor (TF)',
                            ourVal: ourRow.tf,
                            rivVal: rivalRow.tf,
                            winner: ourRow.tf > rivalRow.tf ? 'our' : rivalRow.tf > ourRow.tf ? 'riv' : 'tie',
                          },
                          {
                            label: 'Tantos en contra (TC)',
                            ourVal: ourRow.tc,
                            rivVal: rivalRow.tc,
                            winner: ourRow.tc < rivalRow.tc ? 'our' : rivalRow.tc < ourRow.tc ? 'riv' : 'tie',
                          },
                          {
                            label: 'Diferencia de goles (DG)',
                            ourVal: ourRow.dg > 0 ? `+${ourRow.dg}` : ourRow.dg,
                            rivVal: rivalRow.dg > 0 ? `+${rivalRow.dg}` : rivalRow.dg,
                            winner: ourRow.dg > rivalRow.dg ? 'our' : rivalRow.dg > ourRow.dg ? 'riv' : 'tie',
                          },
                          {
                            label: 'Media goleadora (TF/PJ)',
                            ourVal: (ourRow.tf / Math.max(1, ourRow.pj)).toFixed(2),
                            rivVal: (rivalRow.tf / Math.max(1, rivalRow.pj)).toFixed(2),
                            winner:
                              ourRow.tf / Math.max(1, ourRow.pj) >
                              rivalRow.tf / Math.max(1, rivalRow.pj)
                                ? 'our'
                                : 'riv',
                          },
                          {
                            label: 'Rendimiento Local / Visitante',
                            ourVal: `L: ${ourRow.homeRecord.pts}p · V: ${ourRow.awayRecord.pts}p`,
                            rivVal: `L: ${rivalRow.homeRecord.pts}p · V: ${rivalRow.awayRecord.pts}p`,
                            winner: 'tie',
                          },
                          {
                            label: 'Racha actual',
                            ourVal: computeStreakMetrics(ourRow.form).currentLabel,
                            rivVal: computeStreakMetrics(rivalRow.form).currentLabel,
                            winner: 'tie',
                          },
                        ].map((row) => (
                          <tr key={row.label} className="hover:bg-zinc-900/40">
                            <td className="py-3 pl-3 font-semibold text-zinc-300">{row.label}</td>
                            <td
                              className={`py-3 text-center font-bold ${
                                row.winner === 'our'
                                  ? 'text-emerald-400 bg-emerald-500/10 rounded-lg'
                                  : 'text-zinc-200'
                              }`}
                            >
                              {row.ourVal}
                            </td>
                            <td
                              className={`py-3 pr-3 text-center font-bold ${
                                row.winner === 'riv'
                                  ? 'text-emerald-400 bg-emerald-500/10 rounded-lg'
                                  : 'text-zinc-200'
                              }`}
                            >
                              {row.rivVal}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {dossierSection === 'profile' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                      <h4 className="text-base font-bold text-white">
                        Perfil Estadístico del Rival · {rivalRow.name}
                      </h4>
                      <p className="text-xs text-zinc-400">
                        Basado exclusivamente en datos oficiales de competición (sin datos
                        individuales de jugadores rivales).
                      </p>

                      <ul className="space-y-2.5 text-sm text-zinc-200">
                        {rivalProfile.traits.map((trait, idx) => (
                          <li
                            key={idx}
                            className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-3 flex items-start gap-2.5"
                          >
                            <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                            <span>{trait}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-3.5">
                          <span className="text-xs font-black uppercase text-emerald-400 block mb-1.5">
                            Fortalezas en datos
                          </span>
                          <ul className="space-y-1 text-xs text-zinc-200">
                            {rivalProfile.strengths.map((s, i) => (
                              <li key={i}>• {s}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-red-950/20 border border-red-500/30 rounded-xl p-3.5">
                          <span className="text-xs font-black uppercase text-red-400 block mb-1.5">
                            Aspectos a vigilar
                          </span>
                          <ul className="space-y-1 text-xs text-zinc-200">
                            {rivalProfile.weaknesses.map((w, i) => (
                              <li key={i}>• {w}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-bold text-white">Estimación Estadística</h4>
                        <span className="text-[11px] font-bold text-zinc-400">
                          Archivada ({statisticalForecast.generatedAt})
                        </span>
                      </div>

                      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-200 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{statisticalForecast.sampleNotice}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 text-center">
                        <div className="bg-zinc-950 border border-emerald-500/30 rounded-xl p-3">
                          <span className="text-[10px] uppercase text-zinc-400 block">
                            Victoria LOS TIOS
                          </span>
                          <span className="text-2xl font-black text-emerald-400">
                            {statisticalForecast.probabilities.win}%
                          </span>
                        </div>
                        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3">
                          <span className="text-[10px] uppercase text-zinc-400 block">Empate</span>
                          <span className="text-2xl font-black text-zinc-200">
                            {statisticalForecast.probabilities.draw}%
                          </span>
                        </div>
                        <div className="bg-zinc-950 border border-red-500/30 rounded-xl p-3">
                          <span className="text-[10px] uppercase text-zinc-400 block">
                            Victoria Rival
                          </span>
                          <span className="text-2xl font-black text-red-400">
                            {statisticalForecast.probabilities.loss}%
                          </span>
                        </div>
                      </div>

                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2">
                        <span className="text-xs font-bold uppercase text-zinc-400 block">
                          Goles Esperados (xG orientativo)
                        </span>
                        <div className="flex items-center justify-between text-sm font-black">
                          <span className="text-white">
                            {getTeamName(nextMatch?.homeId)}:{' '}
                            <span className="text-red-400">
                              {statisticalForecast.expectedGoals.home}
                            </span>
                          </span>
                          <span className="text-white">
                            {getTeamName(nextMatch?.awayId)}:{' '}
                            <span className="text-amber-400">
                              {statisticalForecast.expectedGoals.away}
                            </span>
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 pt-1">
                          {statisticalForecast.keyContext}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Mas Detalles (exclusivo para partidos con scoutingNotesData) */}
                  {scoutingNotesData[nextMatch?.id] && (() => {
                    const currentScouting = scoutingNotesData[nextMatch.id];
                    return (
                      <section className="rounded-2xl border border-amber-500/35 bg-[#121215] p-5 sm:p-6 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                              {currentScouting.badge}
                            </p>
                            <h3 className="text-base sm:text-lg font-black text-white">
                              Mas Detalles
                            </h3>
                          </div>
                          <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[11px] font-bold text-amber-300">
                            {currentScouting.externalSource.label}
                          </span>
                        </div>

                        {/* Capa 1: Fuente externa (Míster de LA ORDEN F. S.) */}
                        <div className="rounded-xl border border-zinc-800 bg-zinc-950/90 p-4 space-y-3">
                          <span className="text-xs font-bold text-zinc-200 block">
                            Fuente externa: {currentScouting.externalSource.origin}
                          </span>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {currentScouting.externalSource.highlights.map((item, idx) => (
                              <div
                                key={idx}
                                className="rounded-xl border border-zinc-800/90 bg-zinc-900/70 p-3 space-y-1.5"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-xs font-black text-white">{item.title}</span>
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                                      item.tag === 'Hipótesis por confirmar'
                                        ? 'bg-red-500/15 text-red-300 border-red-500/30'
                                        : 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                                    }`}
                                  >
                                    {item.tag}
                                  </span>
                                </div>
                                <p className="text-xs text-zinc-300 leading-relaxed">{item.detail}</p>
                              </div>
                            ))}
                          </div>

                          <blockquote className="border-l-2 border-amber-400/70 pl-3 text-xs italic text-zinc-300 leading-relaxed">
                            «{currentScouting.externalSource.quote}»
                          </blockquote>
                        </div>

                        {/* Capa 2: Lectura de Antonio Mayo */}
                        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-black text-emerald-300">
                              🎙️ Lectura de nuestro míster · {currentScouting.misterNote.author}
                            </span>
                            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                              {currentScouting.misterNote.label}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-200 leading-relaxed">
                            {currentScouting.misterNote.text}
                          </p>
                        </div>

                        {/* Capa 3: Mini-Pizarra de Plan de Partido */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {currentScouting.actionPlan.map((col, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5 space-y-2"
                            >
                              <h5 className="text-xs font-black uppercase tracking-wide text-white">
                                {col.title}
                              </h5>
                              <ul className="space-y-1.5 text-xs text-zinc-300">
                                {col.items.map((point, pIdx) => (
                                  <li key={pIdx} className="flex items-start gap-1.5">
                                    <span className="text-amber-400 font-bold">•</span>
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </section>
                    );
                  })()}
                </div>
              )}

              {dossierSection === 'simulator' && simulationResult && (
                <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-5">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">
                      Simulador de Clasificación · Jornada {nextMatch?.matchday ?? 5}
                    </h4>
                    <p className="text-xs text-zinc-400">
                      Simula el marcador de LOS TIOS FC vs {rivalRow.name} y revisa su efecto en
                      puntos, DG y posición
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { id: 'WIN', label: 'Victoria LOS TIOS FC' },
                      { id: 'DRAW', label: 'Empate' },
                      { id: 'LOSS', label: 'Derrota LOS TIOS FC' },
                      { id: 'CUSTOM', label: 'Marcador personalizado' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSimScenario(opt.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          simScenario === opt.id
                            ? 'bg-red-600 text-white border-red-500 shadow-lg shadow-red-600/20'
                            : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {simScenario === 'CUSTOM' && (
                    <div className="flex flex-wrap items-center gap-3 bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 text-xs">
                      <label className="flex items-center gap-2 font-bold text-red-400">
                        <span>LOS TIOS FC</span>
                        <input
                          type="number"
                          min="0"
                          max="20"
                          value={customOurGoals}
                          onChange={(e) => setCustomOurGoals(e.target.value)}
                          className="w-16 bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1.5 text-white font-black text-center"
                        />
                      </label>
                      <span className="font-black text-zinc-500">-</span>
                      <label className="flex items-center gap-2 font-bold text-amber-400">
                        <input
                          type="number"
                          min="0"
                          max="20"
                          value={customRivalGoals}
                          onChange={(e) => setCustomRivalGoals(e.target.value)}
                          className="w-16 bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1.5 text-white font-black text-center"
                        />
                        <span>{rivalRow.name}</span>
                      </label>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                      <span className="text-[11px] font-bold uppercase text-zinc-500 block">
                        Puntos Proyectados LOS TIOS FC
                      </span>
                      <p className="text-2xl font-black text-white mt-1">
                        {simulationResult.projectedOurs?.puntos} pts{' '}
                        <span className="text-xs font-bold text-emerald-400">
                          ({simulationResult.deltaPts >= 0 ? `+${simulationResult.deltaPts}` : simulationResult.deltaPts})
                        </span>
                      </p>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                      <span className="text-[11px] font-bold uppercase text-zinc-500 block">
                        Posición Proyectada
                      </span>
                      <p className="text-2xl font-black text-red-400 mt-1">
                        {simulationResult.projectedOurs?.position}º
                      </p>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        {simulationResult.isExactPosition
                          ? 'Posición exacta (jornada cerrada)'
                          : `Posición orientativa (${simulationResult.pendingOtherCount} de ${simulationResult.totalOtherCount} partidos restantes de J${nextMatch?.matchday ?? 5} pendientes)`}
                      </p>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                      <span className="text-[11px] font-bold uppercase text-zinc-500 block">
                        Diferencia de Goles (DG)
                      </span>
                      <p className="text-2xl font-black text-white mt-1">
                        {(simulationResult.projectedOurs?.dg ?? 0) > 0
                          ? `+${simulationResult.projectedOurs?.dg}`
                          : simulationResult.projectedOurs?.dg}{' '}
                        <span className="text-xs font-semibold text-zinc-400">
                          (Simulado: {simulationResult.ourGoals}-{simulationResult.rivalGoals})
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[540px]">
                      <thead>
                        <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                          <th className="py-2.5 pl-3">Pos</th>
                          <th className="py-2.5">Equipo</th>
                          <th className="py-2.5 text-center">PJ</th>
                          <th className="py-2.5 text-center">DG</th>
                          <th className="py-2.5 pr-3 text-right">Puntos</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/60 text-sm">
                        {simulationResult.projectedTable.map((t) => (
                          <tr
                            key={t.id}
                            className={
                              t.isOurs
                                ? 'bg-red-600/20 text-white font-bold'
                                : t.id === nextRivalId
                                ? 'bg-amber-500/10 text-amber-200'
                                : 'text-zinc-300'
                            }
                          >
                            <td className="py-2.5 pl-3 font-black">{t.position}º</td>
                            <td className="py-2.5 font-semibold">{t.name}</td>
                            <td className="py-2.5 text-center text-zinc-400">{t.pj}</td>
                            <td className="py-2.5 text-center">
                              {t.dg > 0 ? `+${t.dg}` : t.dg}
                            </td>
                            <td className="py-2.5 pr-3 text-right font-black text-white">
                              {t.puntos}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {dossierSection === 'reports' && (
                <div className="space-y-4">
                  <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5">
                    <h4 className="text-base sm:text-lg font-bold text-white">
                      Archivo Histórico de Informes PREPARTIDO y POSTPARTIDO
                    </h4>
                    <p className="text-xs text-zinc-400">
                      Cada informe está vinculado al identificador estable del partido. Las previas
                      guardadas se conservan al registrar el informe posterior.
                    </p>
                  </div>

                  {Object.values(preMatchReportsData)
                    .sort((a, b) => b.matchday - a.matchday)
                    .map((pre) => {
                      const post = postMatchReportsData[pre.matchId];
                      const matchObj = matchesData.find((m) => m.id === pre.matchId);
                      return (
                        <div
                          key={pre.matchId}
                          className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                            <div>
                              <span className="text-[11px] font-black uppercase text-red-400 block">
                                ID: {pre.matchId} · Jornada {pre.matchday}
                              </span>
                              <h5 className="text-base font-black text-white">
                                LOS TIOS FC vs {pre.rivalName}
                              </h5>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-zinc-900 border border-zinc-700 text-zinc-200">
                                PREPARTIDO ({pre.generatedAt})
                              </span>
                              {post && (
                                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                                  POSTPARTIDO ({post.recordedAt})
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 space-y-2">
                              <span className="font-black uppercase text-zinc-300 block">
                                1. Informe PREPARTIDO (Archivado)
                              </span>
                              <p className="text-zinc-400">
                                Rival antes del encuentro:{' '}
                                <strong className="text-white">
                                  {pre.rivalPosBefore ? `${pre.rivalPosBefore}º` : 'Sin pos.'} ·{' '}
                                  {pre.rivalPtsBefore} pts
                                </strong>
                              </p>
                              <p className="text-zinc-400">
                                Probabilidades previas:{' '}
                                <strong className="text-emerald-400">
                                  V {pre.probabilities.win}%
                                </strong>{' '}
                                /{' '}
                                <strong className="text-zinc-200">
                                  E {pre.probabilities.draw}%
                                </strong>{' '}
                                /{' '}
                                <strong className="text-red-400">
                                  D {pre.probabilities.loss}%
                                </strong>
                              </p>
                              <p className="text-zinc-400">
                                xG estimados:{' '}
                                <strong className="text-white">
                                  {pre.expectedGoals.home} - {pre.expectedGoals.away}
                                </strong>
                              </p>
                              <p className="text-zinc-400">{pre.keyContext}</p>
                            </div>

                            <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 space-y-2">
                              <span className="font-black uppercase text-emerald-400 block">
                                2. Informe POSTPARTIDO
                              </span>
                              {post ? (
                                <>
                                  <p className="text-zinc-300 font-bold">
                                    Marcador definitivo:{' '}
                                    <span className="text-white text-sm">
                                      {getTeamName(matchObj?.homeId)} {post.finalScore.home} -{' '}
                                      {post.finalScore.away} {getTeamName(matchObj?.awayId)}
                                    </span>
                                  </p>
                                  <p className="text-zinc-400">
                                    Goles reales combinados:{' '}
                                    <strong className="text-white">
                                      {post.finalScore.home + post.finalScore.away}
                                    </strong>{' '}
                                    frente a{' '}
                                    <strong className="text-zinc-200">
                                      {(pre.expectedGoals.home + pre.expectedGoals.away).toFixed(1)}{' '}
                                      xG previos
                                    </strong>
                                    .
                                  </p>
                                  <p className="text-zinc-400">
                                    Consecuencia clasificatoria:{' '}
                                    <strong className="text-zinc-200">
                                      {post.standingsConsequence}
                                    </strong>
                                  </p>
                                  <p className="text-zinc-200 bg-zinc-900/80 border border-zinc-800 rounded-lg p-2.5">
                                    {post.automaticConclusion}
                                  </p>
                                </>
                              ) : (
                                <p className="text-zinc-500">
                                  Partido aún no disputado. Al actualizar su resultado se habilitará
                                  aquí el informe posterior manteniendo intacta la previa.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}

          {/* ==============================================================
              4. LIGA IMD
          ============================================================== */}
          {activeTab === 'league' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#121215] border border-zinc-800/90 rounded-2xl p-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Liga IMD Sevilla · Competición</h3>
                  <p className="text-xs text-zinc-400">
                    Calendario oficial de 14 jornadas, clasificación y seguimiento global
                  </p>
                </div>

                <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setLeagueSection('fixtures')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      leagueSection === 'fixtures'
                        ? 'bg-red-600 text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Jornadas y Tabla
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeagueSection('global')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      leagueSection === 'global'
                        ? 'bg-red-600 text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Seguimiento Global
                  </button>
                </div>
              </div>

              {leagueSection === 'fixtures' && (
                <>
                  <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
                      <div>
                        <h4 className="text-base font-bold text-white">
                          Calendario y Resultados · IMD Sevilla
                        </h4>
                        <p className="text-xs text-zinc-400">
                          Pulsa sobre cualquier partido de LOS TIOS FC para ver su ficha
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setOnlyOurMatches(!onlyOurMatches)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all self-start lg:self-auto ${
                          onlyOurMatches
                            ? 'bg-red-600 text-white border-red-500 shadow-lg shadow-red-600/25'
                            : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-red-500/50'
                        }`}
                      >
                        <Filter className="w-3.5 h-3.5" />
                        {onlyOurMatches
                          ? 'Mostrando: Solo LOS TIOS FC (14)'
                          : 'Filtrar: Solo LOS TIOS FC'}
                      </button>
                    </div>

                    {!onlyOurMatches && (
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 border-b border-zinc-800/80">
                        {Array.from({ length: settingsData.totalMatchdays }, (_, i) => i + 1).map(
                          (md) => {
                            const isDisputed = playedMatchdays.includes(md);
                            return (
                              <button
                                key={md}
                                type="button"
                                onClick={() => setSelectedMatchday(md)}
                                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                                  selectedMatchday === md
                                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/25'
                                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                                }`}
                              >
                                <span>J{md}</span>
                                {isDisputed && (
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      selectedMatchday === md ? 'bg-white' : 'bg-emerald-400'
                                    }`}
                                  />
                                )}
                              </button>
                            );
                          }
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {visibleMatches.map((m) => {
                        const isOurMatch = m.homeId === 't1' || m.awayId === 't1';
                        const hasStats = Boolean(playerMatchStatsData[m.id]);
                        return (
                          <div
                            key={m.id}
                            onClick={() => isOurMatch && setSelectedMatchModal(m)}
                            className={`rounded-xl p-4 border transition-all ${
                              isOurMatch
                                ? 'bg-red-950/20 border-red-500/40 hover:border-red-500 cursor-pointer'
                                : 'bg-zinc-950/85 border-zinc-800/80'
                            }`}
                          >
                            <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-2.5 gap-2">
                              <span className="font-semibold text-zinc-300">
                                {onlyOurMatches ? `J${m.matchday} · ` : ''}
                                {m.postponed
                                  ? 'Aplazado (lluvia) · Sin fecha'
                                  : `${m.obs} ${m.date} · ${m.time}`}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {isOurMatch && (
                                  <span className="px-2 py-0.5 rounded bg-red-600/20 border border-red-500/30 text-[10px] font-bold text-red-300">
                                    {hasStats ? 'Ver ficha ↗' : 'Pendiente'}
                                  </span>
                                )}
                                <span
                                  className={`px-2 py-0.5 rounded border text-[10px] font-bold ${
                                    m.postponed
                                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                                      : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                                  }`}
                                >
                                  {m.played
                                    ? 'Definitivo'
                                    : m.postponed
                                    ? 'Aplazado (lluvia) · Sin fecha'
                                    : 'Programado'}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-3 my-2">
                              <span
                                className={`flex-1 text-xs sm:text-sm font-semibold truncate ${
                                  m.homeId === 't1' ? 'text-red-400 font-black' : 'text-zinc-200'
                                }`}
                              >
                                {getTeamName(m.homeId)}
                              </span>

                              <div
                                className={`px-3 py-1 rounded-lg border font-black text-sm min-w-[70px] text-center ${
                                  m.played
                                    ? 'bg-zinc-900 border-zinc-700 text-white'
                                    : m.postponed
                                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 text-xs'
                                    : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                                }`}
                              >
                                {m.played ? `${m.homeGoals} - ${m.awayGoals}` : m.postponed ? 'APL.' : 'VS'}
                              </div>

                              <span
                                className={`flex-1 text-xs sm:text-sm font-semibold text-right truncate ${
                                  m.awayId === 't1' ? 'text-red-400 font-black' : 'text-zinc-200'
                                }`}
                              >
                                {getTeamName(m.awayId)}
                              </span>
                            </div>

                            <div className="mt-2.5 pt-2 border-t border-zinc-800/60 flex items-center gap-1.5 text-[11px] text-zinc-500">
                              <MapPin className="w-3.5 h-3.5 text-red-500/80 shrink-0" />
                              <span className="truncate">{m.venue}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tabla Clasificatoria Completa */}
                  <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-lg font-bold text-white">
                          Tabla Clasificatoria Oficial IMD
                        </h4>
                        <p className="text-xs text-zinc-400">
                          Pulsa sobre cualquier equipo para abrir su ficha completa con desglose y análisis
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                        Jornada N.º {latestPlayedMatchday} · Resultados Actualizados
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[740px]">
                        <thead>
                          <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                            <th className="py-3 pl-3">Pos</th>
                            <th className="py-3">Equipo</th>
                            <th className="py-3 text-center">PJ</th>
                            <th className="py-3 text-center">PG</th>
                            <th className="py-3 text-center">PE</th>
                            <th className="py-3 text-center">PP</th>
                            <th className="py-3 text-center">PNP</th>
                            <th className="py-3 text-center">TF</th>
                            <th className="py-3 text-center">TC</th>
                            <th className="py-3 text-center">DG</th>
                            <th className="py-3 pr-3 text-right">Puntos</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/60 text-sm">
                          {standings.map((team, index) => (
                            <tr
                              key={team.id}
                              onClick={() => setSelectedTeamModalId(team.id)}
                              className={`cursor-pointer transition-colors ${
                                team.isOurs
                                  ? 'bg-red-600/20 hover:bg-red-600/30 text-white font-bold'
                                  : 'text-zinc-300 hover:bg-zinc-900/70'
                              }`}
                            >
                              <td className="py-3 pl-3">
                                <span
                                  className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold ${
                                    index === 0
                                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                                      : team.isOurs
                                      ? 'bg-red-600 text-white'
                                      : 'bg-zinc-800 text-zinc-400'
                                  }`}
                                >
                                  {index + 1}
                                </span>
                              </td>
                              <td className="py-3 font-medium">
                                <div className="flex items-center gap-2.5">
                                  {teamCrests[team.id] && (
                                    <TeamCrest teamId={team.id} name={team.name} className="w-6 h-6" />
                                  )}
                                  <span>{team.name}</span>
                                  {teamInstagramLinks[team.id] && (
                                    <a
                                      href={teamInstagramLinks[team.id].url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      title={`Instagram ${teamInstagramLinks[team.id].handle}`}
                                      className="inline-flex items-center justify-center p-1 rounded-md bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/80 hover:border-pink-500/50 text-pink-400 transition-colors"
                                    >
                                      <Instagram className="w-3 h-3" />
                                    </a>
                                  )}
                                  <span className="text-[10px] text-zinc-500 font-semibold">↗</span>
                                </div>
                              </td>
                              <td className="py-3 text-center">{team.pj}</td>
                              <td className="py-3 text-center text-emerald-400 font-semibold">
                                {team.pg}
                              </td>
                              <td className="py-3 text-center text-zinc-400">{team.pe}</td>
                              <td className="py-3 text-center text-red-400">{team.pp}</td>
                              <td className="py-3 text-center text-zinc-500">{team.pnp}</td>
                              <td className="py-3 text-center font-medium">{team.tf}</td>
                              <td className="py-3 text-center text-zinc-400">{team.tc}</td>
                              <td className="py-3 text-center font-semibold">
                                {team.dg > 0 ? `+${team.dg}` : team.dg}
                              </td>
                              <td className="py-3 pr-3 text-right font-black text-base text-white">
                                {team.puntos}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {leagueSection === 'global' && (
                <div className="space-y-6">
                  <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h4 className="text-base font-bold text-white">
                          Evolución Histórica por Equipo
                        </h4>
                        <p className="text-xs text-zinc-400">
                          Compara la trayectoria jornada a jornada de cualquier equipo frente a LOS
                          TIOS FC
                        </p>
                      </div>

                      <select
                        value={selectedTeamEvolutionId}
                        onChange={(e) => setSelectedTeamEvolutionId(e.target.value)}
                        className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-red-500"
                      >
                        {teamsData
                          .filter((t) => t.id !== 't1')
                          .map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name}
                            </option>
                          ))}
                      </select>
                    </div>

                    <MatchdayEvolutionChart
                      matchdays={playedMatchdays}
                      metric={leagueChartMetric}
                      onChangeMetric={setLeagueChartMetric}
                      title="Seguimiento Global por Jornada"
                      subtitle="Posición (1º arriba), puntos acumulados, tantos a favor o en contra"
                      seriesList={[
                        {
                          id: 't1',
                          label: 'LOS TIOS FC',
                          color: '#ef4444',
                          highlight: true,
                          values: buildTeamHistorySeries('t1').map(
                            (s) => s[leagueChartMetric]
                          ),
                        },
                        {
                          id: selectedTeamEvolutionId,
                          label: getTeamName(selectedTeamEvolutionId),
                          color: '#38bdf8',
                          highlight: true,
                          values: buildTeamHistorySeries(selectedTeamEvolutionId).map(
                            (s) => s[leagueChartMetric]
                          ),
                        },
                      ]}
                    />

                    {/* Listado de partidos disputados del equipo seleccionado */}
                    <div className="pt-2 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h5 className="text-sm font-bold text-white">
                            Partidos Disputados · {getTeamName(selectedTeamEvolutionId)}
                          </h5>
                          <p className="text-xs text-zinc-400">
                            Historial completo de encuentros jugados hasta la fecha ({selectedTeamEvolutionMatches.length} PJ)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedTeamModalId(selectedTeamEvolutionId)}
                          className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-xs font-bold transition-all cursor-pointer"
                        >
                          Ver ficha completa del equipo →
                        </button>
                      </div>

                      {selectedTeamEvolutionMatches.length === 0 ? (
                        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-center text-xs text-zinc-400">
                          Este equipo aún no ha disputado partidos oficiales.
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {selectedTeamEvolutionMatches.map((m) => (
                            <div
                              key={m.id}
                              onClick={() => setSelectedMatchModal(m)}
                              className="bg-zinc-950/90 hover:bg-zinc-900 border border-zinc-800/80 hover:border-sky-500/40 rounded-xl p-3.5 cursor-pointer transition-colors space-y-2"
                            >
                              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                                <span className="font-semibold text-zinc-300">
                                  J{m.matchday} · {m.isHome ? 'Local' : 'Visitante'}
                                </span>
                                {renderFormPill(m.result, m.matchday)}
                              </div>

                              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                                <span
                                  className={`font-bold truncate ${
                                    m.homeId === selectedTeamEvolutionId
                                      ? 'text-sky-300'
                                      : 'text-zinc-200'
                                  }`}
                                >
                                  {getTeamName(m.homeId)}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-700 font-black text-white shrink-0">
                                  {m.homeGoals} - {m.awayGoals}
                                </span>
                                <span
                                  className={`font-bold text-right truncate ${
                                    m.awayId === selectedTeamEvolutionId
                                      ? 'text-sky-300'
                                      : 'text-zinc-200'
                                  }`}
                                >
                                  {getTeamName(m.awayId)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Rankings Rápidos de la Liga */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-4 space-y-2.5">
                      <h5 className="text-xs font-black uppercase tracking-wider text-emerald-400">
                        Más Goleadores (TF)
                      </h5>
                      {leagueGlobalMetrics.topScorers.slice(0, 4).map((t, i) => (
                        <div key={t.id} className="flex items-center justify-between text-xs">
                          <span className="text-zinc-200 font-semibold truncate">
                            {i + 1}. {t.name}
                          </span>
                          <span className="font-black text-white">{t.tf}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-4 space-y-2.5">
                      <h5 className="text-xs font-black uppercase tracking-wider text-sky-400">
                        Menos Encajados (TC)
                      </h5>
                      {leagueGlobalMetrics.bestDefenses.slice(0, 4).map((t, i) => (
                        <div key={t.id} className="flex items-center justify-between text-xs">
                          <span className="text-zinc-200 font-semibold truncate">
                            {i + 1}. {t.name}
                          </span>
                          <span className="font-black text-white">{t.tc}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-4 space-y-2.5">
                      <h5 className="text-xs font-black uppercase tracking-wider text-amber-400">
                        Mejor Racha Victorias
                      </h5>
                      {leagueGlobalMetrics.bestStreaks.slice(0, 4).map((t, i) => (
                        <div key={t.id} className="flex items-center justify-between text-xs">
                          <span className="text-zinc-200 font-semibold truncate">
                            {i + 1}. {t.name}
                          </span>
                          <span className="font-black text-emerald-400">
                            {t.streak.maxWinStreak}V
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-4 space-y-2.5">
                      <h5 className="text-xs font-black uppercase tracking-wider text-red-400">
                        Mayor Subida (J1 → Actual)
                      </h5>
                      {leagueGlobalMetrics.biggestClimbers.slice(0, 4).map((t, i) => (
                        <div key={t.id} className="flex items-center justify-between text-xs">
                          <span className="text-zinc-200 font-semibold truncate">
                            {i + 1}. {t.name}
                          </span>
                          <span className="font-black text-white flex items-center gap-0.5">
                            {t.posChange > 0 ? (
                              <>
                                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />+
                                {t.posChange}
                              </>
                            ) : t.posChange < 0 ? (
                              <>
                                <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                                {t.posChange}
                              </>
                            ) : (
                              <>
                                <Minus className="w-3.5 h-3.5 text-zinc-500" />0
                              </>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==============================================================
              5. PLANTILLA (14 JUGADORES REALES)
          ============================================================== */}
          {activeTab === 'squad' && (
            <div className={squadViewMode === 'board' ? 'space-y-2' : 'space-y-5'}>
              {/* Resumen disciplinario (oculto en modo Pizarra) */}
              {squadViewMode !== 'board' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-4">
                    <span className="text-[11px] font-bold uppercase text-zinc-500 block">
                      Goles / Asist.
                    </span>
                    <p className="text-xl font-black text-white mt-1">
                      {squadTotals.goals} / {squadTotals.assists}
                    </p>
                  </div>
                  <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-4">
                    <span className="text-[11px] font-bold uppercase text-zinc-500 block">
                      MVPs Totales
                    </span>
                    <p className="text-xl font-black text-amber-400 mt-1">{squadTotals.mvp}</p>
                  </div>
                  <div className="bg-[#121215] border border-amber-500/30 rounded-2xl p-4">
                    <span className="text-[11px] font-bold uppercase text-amber-300 block">
                      Tarjetas Amarillas
                    </span>
                    <p className="text-xl font-black text-amber-300 mt-1">
                      🟨 {squadTotals.yellowCards}
                    </p>
                  </div>
                  <div className="bg-[#121215] border border-red-500/30 rounded-2xl p-4">
                    <span className="text-[11px] font-bold uppercase text-red-400 block">
                      Tarjetas Rojas
                    </span>
                    <p className="text-xl font-black text-red-400 mt-1">
                      🟥 {squadTotals.redCards}
                    </p>
                  </div>
                </div>
              )}

              {/* Selector Vista general (por defecto) / Tabla / Pizarra */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 bg-[#121215] p-1 rounded-xl border border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setSquadViewMode('cards')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      squadViewMode === 'cards'
                        ? 'bg-red-600 text-white shadow'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Vista general
                  </button>
                  <button
                    type="button"
                    onClick={() => setSquadViewMode('table')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      squadViewMode === 'table'
                        ? 'bg-red-600 text-white shadow'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Tabla
                  </button>
                  <button
                    type="button"
                    onClick={() => setSquadViewMode('board')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer border ${
                      squadViewMode === 'board'
                        ? 'bg-gradient-to-r from-amber-500 to-red-600 text-white border-amber-300/70 shadow-lg shadow-red-600/30'
                        : 'bg-gradient-to-r from-amber-500/15 to-red-600/15 text-amber-200 border-amber-500/40 hover:border-amber-400 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Simulador de Campo</span>
                    <span className="px-1.5 py-0.5 rounded bg-yellow-400 text-zinc-950 text-[9px] font-black leading-none">
                      NUEVO
                    </span>
                  </button>
                </div>
                <span className="text-[11px] text-zinc-500 font-semibold">
                  {squadViewMode === 'board'
                    ? `${quintetMetrics.count}/5 en pista`
                    : `${filteredAndSortedPlayers.length} jugadores`}
                </span>
              </div>

              {/* Buscador y filtros (oculto en modo Pizarra) */}
              {squadViewMode !== 'board' && (
                <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar jugador por nombre..."
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                    {['Todos', 'Portero', 'Defensa', 'Medio', 'Delantero'].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setRoleFilter(role)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          roleFilter === role
                            ? 'bg-red-600 text-white'
                            : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {squadViewMode === 'board' ? (
                <div className="flex flex-col lg:flex-row gap-3 items-stretch justify-center">
                  {/* Columna Principal: Barra compacta + Campo Azul Oficial 40x20 */}
                  <div className="w-full md:max-w-2xl mx-auto flex flex-col gap-2">
                    {/* Barra superior ultracompacta */}
                    <div className="bg-[#121215] border border-zinc-800/90 rounded-xl p-1.5 flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1">
                        {Object.values(TACTICAL_SYSTEMS).map((sys) => (
                          <button
                            key={sys.id}
                            type="button"
                            onClick={() => handleChangeTacticalSystem(sys.id)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                              tacticalSystem === sys.id
                                ? 'bg-blue-600 text-white shadow'
                                : 'bg-zinc-900 text-zinc-400 hover:text-white'
                            }`}
                          >
                            {sys.shortLabel}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-1">
                        {[1, 2].map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => setActiveQuintet(q)}
                            className={`px-2 py-1 rounded-lg text-[10px] sm:text-xs font-black border transition-all cursor-pointer ${
                              activeQuintet === q
                                ? 'bg-red-600 text-white border-red-500'
                                : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white'
                            }`}
                          >
                            Q{q}
                          </button>
                        ))}

                        <button
                          type="button"
                          onClick={handleClearQuintet}
                          title="Limpiar quinteto"
                          className="inline-flex items-center justify-center p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Campo Oficial de Fútbol Sala 40x20 vertical (Arrastre libre) */}
                    <div
                      ref={pitchRef}
                      onPointerMove={handlePitchPointerMove}
                      onPointerUp={handlePitchPointerUp}
                      onPointerCancel={handlePitchPointerUp}
                      className="relative w-full h-[calc(100dvh-225px)] sm:h-[calc(100dvh-190px)] md:h-[calc(100vh-140px)] min-h-[360px] md:min-h-[460px] rounded-2xl overflow-hidden border-2 border-white/80 shadow-2xl bg-gradient-to-b from-[#1e40af] via-[#1d4ed8] to-[#1e3a8a] touch-none select-none"
                    >
                      {/* Líneas oficiales blancas SVG (40x20 vertical -> viewBox 200x400) */}
                      <svg
                        viewBox="0 0 200 400"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        aria-hidden="true"
                      >
                        {/* Perímetro */}
                        <rect x="6" y="6" width="188" height="388" fill="none" stroke="#ffffff" strokeWidth="2.5" />
                        {/* Línea de medio campo */}
                        <line x1="6" y1="200" x2="194" y2="200" stroke="#ffffff" strokeWidth="2.2" />
                        {/* Círculo central */}
                        <circle cx="100" cy="200" r="30" fill="none" stroke="#ffffff" strokeWidth="2.2" />
                        <circle cx="100" cy="200" r="2.8" fill="#ffffff" />

                        {/* Portería superior */}
                        <rect x="85" y="1" width="30" height="5" fill="none" stroke="#ffffff" strokeWidth="2.2" />
                        {/* Área de penalti superior (arco 6m) */}
                        <path
                          d="M 28 6 A 60 60 0 0 0 85 66 L 115 66 A 60 60 0 0 0 172 6"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="2.2"
                        />
                        {/* Punto de penalti 6m superior */}
                        <circle cx="100" cy="66" r="2.6" fill="#ffffff" />
                        {/* Punto doble penalti 10m superior */}
                        <circle cx="100" cy="106" r="2.6" fill="#ffffff" />

                        {/* Portería inferior */}
                        <rect x="85" y="394" width="30" height="5" fill="none" stroke="#ffffff" strokeWidth="2.2" />
                        {/* Área de penalti inferior (arco 6m) */}
                        <path
                          d="M 28 394 A 60 60 0 0 1 85 334 L 115 334 A 60 60 0 0 1 172 394"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="2.2"
                        />
                        {/* Punto de penalti 6m inferior */}
                        <circle cx="100" cy="334" r="2.6" fill="#ffffff" />
                        {/* Punto doble penalti 10m inferior */}
                        <circle cx="100" cy="294" r="2.6" fill="#ffffff" />
                      </svg>

                      {/* Las 5 posiciones con cartas estilo FUT (arrastrables libremente) */}
                      {currentSystemConfig.slots.map((slot) => {
                        const playerId = currentQuintetMap[slot.id];
                        const player = playersData.find((p) => p.id === playerId) || null;
                        const isMvp = Boolean(
                          player &&
                            latestOurPlayedMatchMvp &&
                            player.id === latestOurPlayedMatchMvp.id
                        );
                        const customPos = (customSlotPositions[activeQuintet] || {})[slot.id];
                        const posX = customPos ? customPos.x : slot.x;
                        const posY = customPos ? customPos.y : slot.y;
                        const isDragging = draggingSlotId === slot.id;
                        return (
                          <div
                            key={slot.id}
                            onPointerDown={(e) => handleSlotPointerDown(e, slot.id)}
                            style={{
                              left: `${posX}%`,
                              top: `${posY}%`,
                            }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 touch-none ${
                              isDragging ? 'z-30 cursor-grabbing scale-105' : 'z-10 cursor-grab'
                            }`}
                          >
                            <FutsalFutCard
                              player={player}
                              slotLabel={slot.label}
                              isMvp={isMvp}
                              responsive
                              onClick={() => {
                                if (!dragMovedRef.current) {
                                  setSelectedBoardSlot(slot.id);
                                }
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Panel lateral compacto en escritorio con métricas del quinteto */}
                  <aside className="hidden lg:flex lg:flex-col lg:w-60 bg-[#121215] border border-zinc-800/90 rounded-2xl p-4 space-y-4 self-start">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-red-400">
                        Quinteto {activeQuintet} · {currentSystemConfig.shortLabel}
                      </span>
                      <h4 className="text-sm font-black text-white mt-0.5">
                        Métricas del Quinteto
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">Goles</span>
                        <span className="text-lg font-black text-emerald-400">
                          {quintetMetrics.goals}
                        </span>
                      </div>
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">Asist.</span>
                        <span className="text-lg font-black text-sky-400">
                          {quintetMetrics.assists}
                        </span>
                      </div>
                      <div className="col-span-2 bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                        <span className="text-[10px] text-zinc-500 block">MVPs Acumulados</span>
                        <span className="text-lg font-black text-amber-400">
                          ★ {quintetMetrics.mvps}
                        </span>
                      </div>
                    </div>

                    {latestOurPlayedMatchMvp && (
                      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs space-y-1">
                        <span className="text-[10px] font-black uppercase text-amber-300 block">
                          Carta MVP Activa
                        </span>
                        <p className="text-zinc-200 font-bold">
                          ★ {latestOurPlayedMatchMvp.name}
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          MVP en la última jornada disputada
                        </p>
                      </div>
                    )}

                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Arrastra cualquier carta libremente por el campo para ajustar tu pizarra. Al cambiar de sistema (Rombo/Caja) los jugadores vuelven a recolocarse solos.
                    </p>
                  </aside>
                </div>
              ) : squadViewMode === 'cards' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-20 pt-14">
                  {filteredAndSortedPlayers.map((player) => (
                    <div
                      key={player.id}
                      onClick={() => setSelectedPlayerModal(player)}
                      className="group relative bg-gradient-to-b from-zinc-900/90 via-[#121215] to-[#0d0d10] border border-zinc-800/90 hover:border-red-500/70 rounded-2xl pt-24 sm:pt-28 pb-3 px-3 cursor-pointer transition-all hover:-translate-y-1 shadow-lg hover:shadow-red-950/25 flex flex-col justify-between"
                    >
                      {player.number != null && (
                        <div className="absolute top-3 right-4 z-20 text-white text-4xl sm:text-5xl font-black tracking-tighter leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)] select-none">
                          {player.number}
                        </div>
                      )}
                      <div
                        className="absolute -top-14 left-1/2 -translate-x-1/2 w-[150px] sm:w-[172px] h-[155px] sm:h-[175px] pointer-events-none flex items-start justify-center overflow-hidden"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, transparent 0%, black 4%, black 88%, transparent 100%)',
                          maskImage:
                            'linear-gradient(to bottom, transparent 0%, black 4%, black 88%, transparent 100%)',
                        }}
                      >
                        <img
                          src={getPlayerImage(player.id)}
                          alt={player.name}
                          className="w-full h-[132%] max-w-none object-contain object-top drop-shadow-[0_12px_18px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
                          style={{
                            WebkitMaskImage:
                              'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
                            maskImage:
                              'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
                          }}
                        />
                      </div>

                      <div className="relative z-10 text-center space-y-1.5 mt-1">
                        <div className="bg-gradient-to-t from-[#121215] via-[#121215]/95 to-transparent pt-2">
                          <h4 className="font-black text-sm sm:text-base text-white truncate">
                            {player.name}
                          </h4>
                          <span
                            className={`inline-block mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-bold border ${getRoleBadgeStyle(
                              player.role
                            )}`}
                          >
                            {player.role}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-1 pt-2 border-t border-zinc-800/80 text-center">
                          <div className="bg-zinc-950/80 rounded-lg py-1 px-0.5">
                            <span className="text-[9px] text-zinc-500 uppercase block leading-none">
                              PJ
                            </span>
                            <span className="text-xs font-black text-white mt-0.5 block">
                              {player.pj}
                            </span>
                          </div>
                          {player.role === 'Portero' ? (
                            <>
                              <div className="bg-zinc-950/80 rounded-lg py-1 px-0.5">
                                <span className="text-[9px] text-zinc-500 uppercase block leading-none">
                                  Enc
                                </span>
                                <span className="text-xs font-black text-red-400 mt-0.5 block">
                                  {player.conceded}
                                </span>
                              </div>
                              <div className="bg-zinc-950/80 rounded-lg py-1 px-0.5">
                                <span className="text-[9px] text-zinc-500 uppercase block leading-none">
                                  MVP
                                </span>
                                <span className="text-xs font-black text-amber-400 mt-0.5 block">
                                  {player.mvp}
                                </span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="bg-zinc-950/80 rounded-lg py-1 px-0.5">
                                <span className="text-[9px] text-zinc-500 uppercase block leading-none">
                                  G
                                </span>
                                <span className="text-xs font-black text-emerald-400 mt-0.5 block">
                                  {player.goals}
                                </span>
                              </div>
                              <div className="bg-zinc-950/80 rounded-lg py-1 px-0.5">
                                <span className="text-[9px] text-zinc-500 uppercase block leading-none">
                                  A
                                </span>
                                <span className="text-xs font-black text-sky-400 mt-0.5 block">
                                  {player.assists}
                                </span>
                              </div>
                            </>
                          )}
                        </div>

                        <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold pt-0.5 min-h-[18px]">
                          {player.mvp > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                              ★ {player.mvp}
                            </span>
                          )}
                          {player.yellowCards > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-400/15 text-amber-300">
                              🟨 {player.yellowCards}
                            </span>
                          )}
                          {player.redCards > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-300">
                              🟥 {player.redCards}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Tarjeta del Míster Antonio Mayo */}
                  {roleFilter === 'Todos' &&
                    coachProfile.name.toLowerCase().includes(searchQuery.toLowerCase()) && (
                      <div
                        onClick={() => setSelectedPlayerModal(coachProfile)}
                        className="group relative bg-gradient-to-b from-amber-950/30 via-[#121215] to-[#0d0d10] border border-amber-500/40 hover:border-amber-400 rounded-2xl pt-24 sm:pt-28 pb-3 px-3 cursor-pointer transition-all hover:-translate-y-1 shadow-lg hover:shadow-amber-950/25 flex flex-col justify-between"
                      >
                        <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-[150px] sm:w-[172px] h-[155px] sm:h-[175px] pointer-events-none flex items-start justify-center overflow-hidden">
                          <img
                            src={getPlayerImage('coach')}
                            alt={coachProfile.name}
                            className="w-full h-[132%] max-w-none object-contain object-top drop-shadow-[0_12px_18px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>

                        <div className="relative z-10 text-center space-y-1.5 mt-1">
                          <div className="bg-gradient-to-t from-[#121215] via-[#121215]/95 to-transparent pt-2">
                            <h4 className="font-black text-sm sm:text-base text-white truncate">
                              {coachProfile.name}
                            </h4>
                            <span className="inline-block mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-bold border bg-amber-500/15 text-amber-300 border-amber-500/40">
                              Míster · Cuerpo Técnico
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-1 pt-2 border-t border-zinc-800/80 text-center">
                            <div className="bg-zinc-950/80 rounded-lg py-1 px-0.5">
                              <span className="text-[9px] text-zinc-500 uppercase block leading-none">
                                PJ
                              </span>
                              <span className="text-xs font-black text-white mt-0.5 block">
                                {ourRow?.pj ?? 0}
                              </span>
                            </div>
                            <div className="bg-zinc-950/80 rounded-lg py-1 px-0.5">
                              <span className="text-[9px] text-zinc-500 uppercase block leading-none">
                                V-E-D
                              </span>
                              <span className="text-[11px] font-black text-emerald-400 mt-0.5 block">
                                {ourRow?.pg ?? 0}-{ourRow?.pe ?? 0}-{ourRow?.pp ?? 0}
                              </span>
                            </div>
                            <div className="bg-zinc-950/80 rounded-lg py-1 px-0.5">
                              <span className="text-[9px] text-zinc-500 uppercase block leading-none">
                                Pts
                              </span>
                              <span className="text-xs font-black text-amber-400 mt-0.5 block">
                                {ourRow?.puntos ?? 0}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-center text-[10px] font-bold text-amber-300/90 pt-0.5 min-h-[18px]">
                            Ver ficha del míster ↗
                          </div>
                        </div>
                      </div>
                    )}
                </div>
              ) : (
                <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[720px]">
                      <thead>
                        <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-400 bg-zinc-950/50">
                          <th className="py-3.5 pl-4">Jugador</th>
                          <th className="py-3.5">Posición</th>
                          <th
                            onClick={() => handleSort('pj')}
                            className="py-3.5 text-center cursor-pointer hover:text-red-400 select-none"
                          >
                            <span className="inline-flex items-center gap-1">
                              PJ <ArrowUpDown className="w-3 h-3" />
                            </span>
                          </th>
                          <th
                            onClick={() => handleSort('goals')}
                            className="py-3.5 text-center cursor-pointer hover:text-red-400 select-none"
                          >
                            <span className="inline-flex items-center gap-1">
                              Goles <ArrowUpDown className="w-3 h-3" />
                            </span>
                          </th>
                          <th
                            onClick={() => handleSort('assists')}
                            className="py-3.5 text-center cursor-pointer hover:text-red-400 select-none"
                          >
                            <span className="inline-flex items-center gap-1">
                              Asist. <ArrowUpDown className="w-3 h-3" />
                            </span>
                          </th>
                          <th
                            onClick={() => handleSort('ga')}
                            className="py-3.5 text-center cursor-pointer hover:text-red-400 select-none"
                          >
                            <span className="inline-flex items-center gap-1">
                              G+A <ArrowUpDown className="w-3 h-3" />
                            </span>
                          </th>
                          <th
                            onClick={() => handleSort('mvp')}
                            className="py-3.5 text-center cursor-pointer hover:text-red-400 select-none"
                          >
                            <span className="inline-flex items-center gap-1">
                              MVP <ArrowUpDown className="w-3 h-3" />
                            </span>
                          </th>
                          <th
                            onClick={() => handleSort('yellowCards')}
                            className="py-3.5 text-center cursor-pointer hover:text-red-400 select-none"
                          >
                            <span className="inline-flex items-center gap-1">
                              Tarj. <ArrowUpDown className="w-3 h-3" />
                            </span>
                          </th>
                          <th
                            onClick={() => handleSort('conceded')}
                            className="py-3.5 pr-4 text-right cursor-pointer hover:text-red-400 select-none"
                          >
                            <span className="inline-flex items-center justify-end gap-1">
                              Enc. <ArrowUpDown className="w-3 h-3" />
                            </span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/60 text-sm">
                        {filteredAndSortedPlayers.map((player) => (
                          <tr
                            key={player.id}
                            onClick={() => setSelectedPlayerModal(player)}
                            className="hover:bg-zinc-900/80 cursor-pointer transition-colors"
                          >
                            <td className="py-3.5 pl-4">
                              <div className="flex items-center gap-2">
                                {player.number != null ? (
                                  <span className="inline-flex items-center justify-center min-w-[28px] px-1.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-700 text-[11px] font-black text-red-400">
                                    #{player.number}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center justify-center min-w-[28px] px-1.5 py-0.5 rounded-md bg-zinc-950 border border-zinc-800/60 text-[11px] font-bold text-zinc-600">
                                    —
                                  </span>
                                )}
                                <p className="font-bold text-white">{player.name}</p>
                              </div>
                            </td>
                            <td className="py-3.5">
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${getRoleBadgeStyle(
                                  player.role
                                )}`}
                              >
                                {player.role}
                              </span>
                            </td>
                            <td className="py-3.5 text-center font-semibold text-zinc-300">
                              {player.pj}
                            </td>
                            <td className="py-3.5 text-center font-black text-white">
                              {player.goals}
                            </td>
                            <td className="py-3.5 text-center text-zinc-300">{player.assists}</td>
                            <td className="py-3.5 text-center font-black text-red-400">
                              {player.goals + player.assists}
                            </td>
                            <td className="py-3.5 text-center font-bold text-amber-400">
                              {player.mvp > 0 ? `★ ${player.mvp}` : '0'}
                            </td>
                            <td className="py-3.5 text-center">
                              {player.yellowCards > 0 || player.redCards > 0 ? (
                                <div className="inline-flex items-center gap-1 flex-wrap justify-center">
                                  {player.yellowCards > 0 && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
                                      🟨 {player.yellowCards}
                                    </span>
                                  )}
                                  {player.redCards > 0 && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-bold">
                                      🟥 {player.redCards}
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-zinc-600">0</span>
                              )}
                            </td>
                            <td className="py-3.5 pr-4 text-right font-semibold text-zinc-400">
                              {player.role === 'Portero' ? `${player.conceded}` : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==============================================================
              6. SOCIAL (INSTAGRAM OFICIAL @los_tios_fc)
          ============================================================== */}
          {activeTab === 'social' && (
            <div className="space-y-6">
              {/* Cabecera Social */}
              <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-60 h-60 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />
                <div className="flex items-center gap-4 relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 p-0.5 shrink-0">
                    <div className="w-full h-full bg-zinc-950 rounded-[14px] flex items-center justify-center">
                      <Instagram className="w-7 h-7 text-pink-400" />
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-black text-white">Instagram Oficial</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-500/15 text-pink-300 border border-pink-500/30">
                        {settingsData.instagramHandle}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      Últimas publicaciones, reels y momentos de la temporada de {settingsData.displayName}.
                    </p>
                  </div>
                </div>

                <a
                  href={settingsData.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-500 hover:to-red-500 text-white text-xs sm:text-sm font-black shadow-lg shadow-pink-600/20 transition-all shrink-0"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Seguir en Instagram</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Última publicación destacada */}
              <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                    <h4 className="text-base sm:text-lg font-bold text-white">
                      Última Publicación
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-600/15 text-red-400 border border-red-500/30">
                    Destacado · Más reciente
                  </span>
                </div>

                <div className="flex justify-center w-full">
                  <InstagramEmbedCard permalink={instagramLatestPost} featured />
                </div>
              </div>

              {/* Galería de publicaciones anteriores */}
              <div className="bg-[#121215] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">
                      Publicaciones Anteriores y Reels
                    </h4>
                    <p className="text-xs text-zinc-400">
                      Ordenadas de la más reciente a la más antigua
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-zinc-900 border border-zinc-800 text-zinc-300">
                    {instagramGalleryPosts.length} publicaciones
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
                  {instagramGalleryPosts.map((url, idx) => (
                    <InstagramEmbedCard key={url || idx} permalink={url} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ====================================================================
          BARRA DE NAVEGACIÓN INFERIOR (MÓVIL)
      ==================================================================== */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#121215]/95 backdrop-blur-xl border-t border-zinc-800 px-1 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-1.5 py-1 rounded-xl text-[9px] font-bold transition-all min-w-0 ${
                active ? 'text-red-500 bg-red-600/10' : 'text-zinc-400'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
          MODAL: FICHA COMPLETA DEL EQUIPO (DESGLOSE Y ANÁLISIS)
      ==================================================================== */}
      {selectedTeamModalData && (() => {
        const { standing, played, upcoming, streak, avgFor, avgAgainst, pointsPct } = selectedTeamModalData;
        return (
          <div
            onClick={() => setSelectedTeamModalId(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#121215] border border-zinc-800 rounded-2xl shadow-2xl p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <TeamCrest
                    teamId={standing.id}
                    name={standing.name}
                    className="w-14 h-14"
                    fallbackLabel={`${standing.position}º`}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-xl font-black text-white truncate">{standing.name}</h4>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-black bg-red-600/20 text-red-400 border border-red-500/30">
                        {standing.position}º Clasificado · {standing.puntos} pts
                      </span>
                      {teamInstagramLinks[standing.id] && (
                        <a
                          href={teamInstagramLinks[standing.id].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-pink-500/15 hover:bg-pink-500/25 text-pink-300 border border-pink-500/30 transition-colors"
                        >
                          <Instagram className="w-3 h-3" />
                          <span>{teamInstagramLinks[standing.id].handle}</span>
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Racha actual: <strong className="text-zinc-200">{streak.currentLabel}</strong> · Mejor racha: <strong className="text-emerald-400">{streak.maxWinStreak}V</strong> · Efectividad: <strong className="text-amber-300">{pointsPct}%</strong>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTeamModalId(null)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Resumen global */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 text-center">
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                  <span className="text-[10px] text-zinc-500 block">PJ</span>
                  <span className="text-base font-black text-white">{standing.pj}</span>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                  <span className="text-[10px] text-zinc-500 block">PG / PE / PP</span>
                  <span className="text-sm font-black text-emerald-400">
                    {standing.pg}/{standing.pe}/{standing.pp}
                  </span>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                  <span className="text-[10px] text-zinc-500 block">TF / TC</span>
                  <span className="text-sm font-black text-white">
                    {standing.tf} / {standing.tc}
                  </span>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                  <span className="text-[10px] text-zinc-500 block">DG</span>
                  <span className="text-base font-black text-sky-400">
                    {standing.dg > 0 ? `+${standing.dg}` : standing.dg}
                  </span>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                  <span className="text-[10px] text-zinc-500 block">Media TF</span>
                  <span className="text-sm font-black text-white">{avgFor}</span>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                  <span className="text-[10px] text-zinc-500 block">Media TC</span>
                  <span className="text-sm font-black text-zinc-300">{avgAgainst}</span>
                </div>
              </div>

              {/* Desglose Local / Visitante */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-3.5 space-y-1">
                  <span className="text-[11px] font-bold uppercase text-zinc-400">Como Local</span>
                  <p className="text-lg font-black text-white">
                    {standing.homeRecord.pts} pts <span className="text-xs font-semibold text-zinc-400">({standing.homeRecord.pj} PJ)</span>
                  </p>
                  <p className="text-zinc-400">
                    {standing.homeRecord.pg}PG · {standing.homeRecord.pe}PE · {standing.homeRecord.pp}PP · {standing.homeRecord.tf} TF / {standing.homeRecord.tc} TC
                  </p>
                </div>
                <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-3.5 space-y-1">
                  <span className="text-[11px] font-bold uppercase text-zinc-400">Como Visitante</span>
                  <p className="text-lg font-black text-white">
                    {standing.awayRecord.pts} pts <span className="text-xs font-semibold text-zinc-400">({standing.awayRecord.pj} PJ)</span>
                  </p>
                  <p className="text-zinc-400">
                    {standing.awayRecord.pg}PG · {standing.awayRecord.pe}PE · {standing.awayRecord.pp}PP · {standing.awayRecord.tf} TF / {standing.awayRecord.tc} TC
                  </p>
                </div>
              </div>

              {/* Partidos disputados */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Partidos Disputados ({played.length})
                </h5>
                <div className="space-y-2">
                  {played.map((m) => (
                    <div
                      key={m.id}
                      className="bg-zinc-950 border border-zinc-800/80 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] text-zinc-500 block">
                          J{m.matchday} · {m.obs} {m.date} · {m.isHome ? 'Local' : 'Visitante'}
                        </span>
                        <span className="font-bold text-zinc-200 truncate block">
                          {getTeamName(m.homeId)} vs {getTeamName(m.awayId)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 font-black text-white">
                          {m.homeGoals} - {m.awayGoals}
                        </span>
                        {renderFormPill(m.result, m.matchday)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Próximos partidos */}
              {upcoming.length > 0 && (
                <div className="space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Próximos Encuentros ({Math.min(upcoming.length, 3)})
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {upcoming.slice(0, 3).map((m) => (
                      <div key={m.id} className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs space-y-1">
                        <span className="text-[10px] text-amber-300 font-bold block">
                          J{m.matchday} · {m.postponed ? 'Aplazado (lluvia) · Sin fecha' : `${m.date} ${m.time}`}
                        </span>
                        <span className="font-bold text-zinc-200 block truncate">
                          {getTeamName(m.homeId)} vs {getTeamName(m.awayId)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* ====================================================================
          MODAL: FICHA DE PARTIDO + COMPARATIVA PRE/POST
      ==================================================================== */}
      {selectedMatchModal && (
        <div
          onClick={() => setSelectedMatchModal(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#121215] border border-zinc-800 rounded-2xl shadow-2xl p-6 space-y-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-600/20 text-red-400 border border-red-500/30">
                    Jornada {selectedMatchModal.matchday} ·{' '}
                    {selectedMatchModal.played ? 'POSTPARTIDO' : 'PREPARTIDO'}
                  </span>
                  {selectedMatchModal.played && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" />
                      {(() => {
                        const stats = playerMatchStatsData[selectedMatchModal.id] || [];
                        const mvpEntry = stats.find((s) => s.mvp);
                        if (!mvpEntry) return 'MVP pendiente';
                        const mvpName = playersData.find((p) => p.id === mvpEntry.playerId)?.name;
                        return mvpName ? `MVP: ${mvpName}` : 'MVP decidido';
                      })()}
                    </span>
                  )}
                </div>
                <h4 className="text-xl font-black text-white">
                  {getTeamName(selectedMatchModal.homeId)}{' '}
                  {selectedMatchModal.played
                    ? `${selectedMatchModal.homeGoals} - ${selectedMatchModal.awayGoals}`
                    : 'VS'}{' '}
                  {getTeamName(selectedMatchModal.awayId)}
                </h4>
                <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-red-500" />
                  <span>
                    {selectedMatchModal.obs} {selectedMatchModal.date} · {selectedMatchModal.time}
                  </span>
                </p>
                <p className="text-xs text-zinc-500 mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  <span>{selectedMatchModal.venue}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMatchModal(null)}
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {postMatchReportsData[selectedMatchModal.id] && (
              <div className="bg-zinc-950/90 border border-emerald-500/30 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-black uppercase text-emerald-400">
                    Informe POSTPARTIDO · Resumen Ejecutivo
                  </span>
                  <span className="text-zinc-400 font-semibold">
                    {postMatchReportsData[selectedMatchModal.id].mvpStatus}
                  </span>
                </div>
                <p className="text-zinc-200 leading-relaxed">
                  {postMatchReportsData[selectedMatchModal.id].automaticConclusion}
                </p>
                <p className="text-zinc-400">
                  {postMatchReportsData[selectedMatchModal.id].standingsConsequence}
                </p>
              </div>
            )}

            {/* Desglose individual */}
            {playerMatchStatsData[selectedMatchModal.id] ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Estadísticas individuales · LOS TIOS FC
                  </h5>
                  <span className="text-[11px] text-zinc-500">
                    {playerMatchStatsData[selectedMatchModal.id].length} jugadores
                  </span>
                </div>

                <div className="space-y-2">
                  {playerMatchStatsData[selectedMatchModal.id].map((entry) => {
                    const pl = playersData.find((p) => p.id === entry.playerId);
                    if (!pl) return null;
                    return (
                      <div
                        key={entry.playerId}
                        onClick={() => {
                          setSelectedMatchModal(null);
                          setSelectedPlayerModal(pl);
                        }}
                        className="flex flex-wrap items-center justify-between gap-3 bg-zinc-950/90 hover:bg-zinc-900 border border-zinc-800/80 rounded-xl px-4 py-3 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {pl.number != null && (
                            <span className="inline-flex items-center justify-center min-w-[28px] px-1.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-700 text-[11px] font-black text-red-400 shrink-0">
                              #{pl.number}
                            </span>
                          )}
                          <div>
                            <p className="font-bold text-sm text-white">{pl.name}</p>
                            <span
                              className={`inline-block px-2 py-0.5 mt-0.5 rounded text-[10px] font-bold border ${getRoleBadgeStyle(
                                pl.role
                              )}`}
                            >
                              {pl.role}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          {entry.mvp && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 font-black">
                              ★ MVP
                            </span>
                          )}
                          {entry.goals > 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                              ⚽ {entry.goals} {entry.goals === 1 ? 'Gol' : 'Goles'}
                            </span>
                          )}
                          {entry.assists > 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold">
                              👟 {entry.assists} Asist.
                            </span>
                          )}
                          {entry.saves > 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold">
                              🧤 {entry.saves} Paradas
                            </span>
                          )}
                          {entry.red ? (
                            <span className="px-2 py-0.5 rounded-md bg-red-500/20 border border-red-500/40 text-red-300 font-black">
                              🟨🟨🟥 Doble amarilla
                            </span>
                          ) : entry.yellow > 0 ? (
                            <span className="px-2 py-0.5 rounded-md bg-amber-400/20 border border-amber-400/40 text-amber-300 font-bold">
                              🟨 {entry.yellow}
                            </span>
                          ) : null}
                          {!entry.mvp &&
                            entry.goals === 0 &&
                            entry.assists === 0 &&
                            !entry.saves &&
                            entry.yellow === 0 && (
                              <span className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-500 font-medium">
                                Jugó
                              </span>
                            )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-5 text-center space-y-1.5">
                <p className="text-sm font-bold text-zinc-200">Partido pendiente de disputar</p>
                <p className="text-xs text-zinc-500">
                  Cuando se juegue, aquí aparecerán los goles, asistencias, paradas, tarjetas y el
                  MVP del encuentro.
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
              {selectedMatchModal.played && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPostMatchId(selectedMatchModal.id);
                    setSelectedMatchModal(null);
                    setActiveTab('postmatch');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/15 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/30 font-bold transition-all cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  <span>Abrir en PostPartido</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedMatchModal(null)}
                className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-bold ml-auto"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: PERFIL DEL JUGADOR / MÍSTER (DETALLE COMPLETO)
      ==================================================================== */}
      {selectedPlayerModal && (() => {
        const isCoach = Boolean(selectedPlayerModal.isCoach);
        const playerMatchLog = isCoach
          ? recentOurMatches.map((m) => {
              const isHome = m.homeId === 't1';
              const gf = isHome ? m.homeGoals : m.awayGoals;
              const gc = isHome ? m.awayGoals : m.homeGoals;
              const rivalName = getTeamName(isHome ? m.awayId : m.homeId);
              const result = gf > gc ? 'W' : gf < gc ? 'L' : 'D';
              return { match: m, isHome, gf, gc, rivalName, result };
            })
          : recentOurMatches
              .map((m) => {
                const entry = (playerMatchStatsData[m.id] || []).find(
                  (s) => s.playerId === selectedPlayerModal.id
                );
                if (!entry) return null;
                const isHome = m.homeId === 't1';
                const rivalName = getTeamName(isHome ? m.awayId : m.homeId);
                return { match: m, entry, rivalName, isHome };
              })
              .filter(Boolean);

        const totalSaves = !isCoach
          ? playerMatchLog.reduce((sum, item) => sum + (item.entry.saves || 0), 0)
          : 0;
        const gaTotal = !isCoach
          ? selectedPlayerModal.goals + selectedPlayerModal.assists
          : 0;
        const goalsPerGame =
          !isCoach && selectedPlayerModal.pj > 0
            ? (selectedPlayerModal.goals / selectedPlayerModal.pj).toFixed(2)
            : '0.00';
        const gaPerGame =
          !isCoach && selectedPlayerModal.pj > 0
            ? (gaTotal / selectedPlayerModal.pj).toFixed(2)
            : '0.00';
        const concededPerGame =
          !isCoach && selectedPlayerModal.role === 'Portero' && selectedPlayerModal.pj > 0
            ? (selectedPlayerModal.conceded / selectedPlayerModal.pj).toFixed(2)
            : '0.00';

        return (
          <div
            onClick={() => setSelectedPlayerModal(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-3 sm:p-4 pt-24 sm:pt-28 pb-8 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#121215] border border-zinc-800 rounded-2xl shadow-2xl p-5 sm:p-6 pt-6 sm:pt-7 space-y-5 my-auto"
            >
              {/* Cabecera con foto grande que sobresale hacia arriba */}
              <div className="flex items-start justify-between gap-3 sm:gap-4 border-b border-zinc-800 pb-4 relative">
                <div className="flex items-end gap-3 sm:gap-5 min-w-0 flex-1">
                  <div className="relative -mt-24 sm:-mt-36 w-28 h-32 sm:w-44 sm:h-48 flex items-start justify-center shrink-0 overflow-hidden pointer-events-none">
                    <img
                      src={getPlayerImage(selectedPlayerModal.id)}
                      alt={selectedPlayerModal.name}
                      className="w-[115%] h-[134%] max-w-none object-contain object-top drop-shadow-[0_14px_20px_rgba(0,0,0,0.9)] pointer-events-none"
                    />
                  </div>
                  <div className="min-w-0 flex-1 pb-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      {!isCoach && selectedPlayerModal.number != null && (
                        <span className="text-white text-2xl sm:text-4xl font-black tracking-tighter leading-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] shrink-0">
                          {selectedPlayerModal.number}
                        </span>
                      )}
                      <h4 className="text-lg sm:text-2xl font-black text-white leading-tight break-words">
                        {selectedPlayerModal.name}
                      </h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-bold border ${
                          isCoach
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                            : getRoleBadgeStyle(selectedPlayerModal.role)
                        }`}
                      >
                        {isCoach ? 'Entrenador · Cuerpo Técnico' : selectedPlayerModal.role}
                      </span>
                      {!isCoach && playerInstagramLinks[selectedPlayerModal.id] && (
                        <a
                          href={playerInstagramLinks[selectedPlayerModal.id].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-bold bg-pink-500/15 hover:bg-pink-500/25 text-pink-300 border border-pink-500/30 transition-colors"
                        >
                          <Instagram className="w-3.5 h-3.5" />
                          <span>{playerInstagramLinks[selectedPlayerModal.id].handle}</span>
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 mt-1.5">
                      {isCoach
                        ? `${settingsData.displayName} · ${settingsData.division}`
                        : `Partidos convocados en acta: ${playerMatchLog.length} de ${recentOurMatches.length}`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPlayerModal(null)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isCoach ? (
                <>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 text-center">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">PJ</span>
                      <span className="text-base font-black text-white">{ourRow?.pj ?? 0}</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">PG</span>
                      <span className="text-base font-black text-emerald-400">{ourRow?.pg ?? 0}</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">PE</span>
                      <span className="text-base font-black text-zinc-200">{ourRow?.pe ?? 0}</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">PP</span>
                      <span className="text-base font-black text-red-400">{ourRow?.pp ?? 0}</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">Puntos</span>
                      <span className="text-base font-black text-amber-400">{ourRow?.puntos ?? 0}</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">TF / TC</span>
                      <span className="text-sm font-black text-white">
                        {ourRow?.tf ?? 0}/{ourRow?.tc ?? 0}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Historial dirigido esta temporada ({playerMatchLog.length})
                    </h5>
                    <div className="space-y-2">
                      {playerMatchLog.map((item) => (
                        <div
                          key={item.match.id}
                          onClick={() => {
                            setSelectedPlayerModal(null);
                            setSelectedMatchModal(item.match);
                          }}
                          className="bg-zinc-950 border border-zinc-800/80 hover:border-amber-500/40 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs cursor-pointer transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="text-[10px] text-zinc-500 block">
                              J{item.match.matchday} · {item.match.date} ·{' '}
                              {item.isHome ? 'Local' : 'Visitante'}
                            </span>
                            <span className="font-bold text-zinc-200 truncate block">
                              vs {item.rivalName}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 font-black text-white">
                              {item.match.homeGoals} - {item.match.awayGoals}
                            </span>
                            {renderFormPill(item.result, item.match.matchday)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 text-center">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">PJ</span>
                      <span className="text-base font-black text-white">{selectedPlayerModal.pj}</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">Goles</span>
                      <span className="text-base font-black text-emerald-400">
                        {selectedPlayerModal.goals}
                      </span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">Asist.</span>
                      <span className="text-base font-black text-sky-400">
                        {selectedPlayerModal.assists}
                      </span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">G+A</span>
                      <span className="text-base font-black text-red-400">{gaTotal}</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">MVP</span>
                      <span className="text-base font-black text-amber-400">
                        {selectedPlayerModal.mvp}
                      </span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2.5">
                      <span className="text-[10px] text-zinc-500 block">Tarj.</span>
                      <span className="text-xs font-black text-amber-300">
                        {selectedPlayerModal.yellowCards}🟨
                        {(selectedPlayerModal.redCards || 0) > 0 && ` ${selectedPlayerModal.redCards}🟥`}
                      </span>
                    </div>
                  </div>

                  {/* Promedios por partido */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center text-xs">
                    <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-3">
                      <span className="text-[10px] text-zinc-500 uppercase block">Goles / PJ</span>
                      <span className="text-sm font-black text-white mt-0.5 block">{goalsPerGame}</span>
                    </div>
                    <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-3">
                      <span className="text-[10px] text-zinc-500 uppercase block">G+A / PJ</span>
                      <span className="text-sm font-black text-red-400 mt-0.5 block">{gaPerGame}</span>
                    </div>
                    {selectedPlayerModal.role === 'Portero' ? (
                      <div className="col-span-2 sm:col-span-1 bg-zinc-950/90 border border-zinc-800 rounded-xl p-3">
                        <span className="text-[10px] text-zinc-500 uppercase block">
                          Enc. / PJ · Paradas
                        </span>
                        <span className="text-sm font-black text-amber-300 mt-0.5 block">
                          {concededPerGame} · {totalSaves} 🧤
                        </span>
                      </div>
                    ) : (
                      <div className="col-span-2 sm:col-span-1 bg-zinc-950/90 border border-zinc-800 rounded-xl p-3">
                        <span className="text-[10px] text-zinc-500 uppercase block">
                          Participación
                        </span>
                        <span className="text-sm font-black text-emerald-400 mt-0.5 block">
                          {recentOurMatches.length > 0
                            ? `${Math.round((selectedPlayerModal.pj / recentOurMatches.length) * 100)}%`
                            : '0%'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Historial partido a partido */}
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Rendimiento partido a partido ({playerMatchLog.length})
                    </h5>
                    {playerMatchLog.length === 0 ? (
                      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-center text-xs text-zinc-400">
                        Sin minutos registrados todavía en las actas disputadas.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {playerMatchLog.map(({ match, entry, rivalName, isHome }) => (
                          <div
                            key={match.id}
                            onClick={() => {
                              setSelectedPlayerModal(null);
                              setSelectedMatchModal(match);
                            }}
                            className="bg-zinc-950 border border-zinc-800/80 hover:border-red-500/40 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs cursor-pointer transition-colors"
                          >
                            <div className="min-w-0">
                              <span className="text-[10px] text-zinc-500 block">
                                J{match.matchday} · {match.date} · {isHome ? 'Local' : 'Visitante'}
                              </span>
                              <span className="font-bold text-zinc-200 truncate block">
                                vs {rivalName} ({match.homeGoals}-{match.awayGoals})
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {entry.mvp && (
                                <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-black">
                                  ★ MVP
                                </span>
                              )}
                              {entry.goals > 0 && (
                                <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                                  ⚽ {entry.goals}
                                </span>
                              )}
                              {entry.assists > 0 && (
                                <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold">
                                  👟 {entry.assists}
                                </span>
                              )}
                              {entry.saves > 0 && (
                                <span className="px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold">
                                  🧤 {entry.saves}
                                </span>
                              )}
                              {entry.conceded > 0 && (
                                <span className="px-2 py-0.5 rounded bg-red-500/15 border border-red-500/30 text-red-300 font-bold">
                                  {entry.conceded} enc.
                                </span>
                              )}
                              {entry.red ? (
                                <span className="px-2 py-0.5 rounded bg-red-500/20 border border-red-500/40 text-red-300 font-black">
                                  🟥
                                </span>
                              ) : entry.yellow > 0 ? (
                                <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold">
                                  🟨 {entry.yellow}
                                </span>
                              ) : null}
                              {!entry.mvp &&
                                entry.goals === 0 &&
                                entry.assists === 0 &&
                                !entry.saves &&
                                !entry.conceded &&
                                !entry.red &&
                                entry.yellow === 0 && (
                                  <span className="text-zinc-500">Jugó</span>
                                )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedPlayerModal(null)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ====================================================================
          BOTTOM SHEET: SELECTOR DE JUGADORES PARA LA PIZARRA 5v5
      ==================================================================== */}
      {selectedBoardSlot && (() => {
        const slotInfo = currentSystemConfig.slots.find((s) => s.id === selectedBoardSlot);
        return (
          <div
            onClick={() => setSelectedBoardSlot(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-2xl max-h-[82vh] flex flex-col bg-[#121215] border-t sm:border border-zinc-800 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-4 border-b border-zinc-800 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-red-400">
                    Quinteto {activeQuintet} · {currentSystemConfig.shortLabel}
                  </span>
                  <h4 className="text-base font-black text-white">
                    Elegir jugador para {slotInfo?.roleName || selectedBoardSlot} ({slotInfo?.label})
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  {currentQuintetMap[selectedBoardSlot] && (
                    <button
                      type="button"
                      onClick={() => handleClearSlot(selectedBoardSlot)}
                      className="px-2.5 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-300 text-xs font-bold cursor-pointer"
                    >
                      Quitar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedBoardSlot(null)}
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 overflow-y-auto grid grid-cols-4 sm:grid-cols-5 gap-3 justify-items-center">
                {playersData.map((pl) => {
                  const assignedSlotId = Object.keys(currentQuintetMap).find(
                    (key) => currentQuintetMap[key] === pl.id
                  );
                  const assignedSlotLabel = assignedSlotId
                    ? currentSystemConfig.slots.find((s) => s.id === assignedSlotId)?.label || 'PISTA'
                    : null;
                  const isMvp = Boolean(
                    latestOurPlayedMatchMvp && pl.id === latestOurPlayedMatchMvp.id
                  );
                  return (
                    <FutsalFutCard
                      key={pl.id}
                      player={pl}
                      slotLabel={
                        pl.role === 'Portero'
                          ? 'POR'
                          : pl.role === 'Defensa'
                          ? 'CIE'
                          : pl.role === 'Medio'
                          ? 'ALA'
                          : 'PIV'
                      }
                      isMvp={isMvp}
                      inPitchBadge={assignedSlotLabel}
                      onClick={() => handleAssignPlayerToSlot(pl.id)}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}