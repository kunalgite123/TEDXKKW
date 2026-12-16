import heroStageImg from '../assets/images/hero-stage.jpg';
import speaker1Img from '../assets/images/speaker-1.jpg';
import speaker2Img from '../assets/images/speaker-2.jpg';
import speaker3Img from '../assets/images/speaker-3.jpg';
import speaker4Img from '../assets/images/speaker-4.jpg';
import speaker5Img from '../assets/images/speaker-5.jpg';
import speaker6Img from '../assets/images/speaker-6.jpg';
import gallery1Img from '../assets/images/gallery-1.jpg';
import gallery2Img from '../assets/images/gallery-2.jpg';
import gallery3Img from '../assets/images/gallery-3.jpg';
import gallery4Img from '../assets/images/gallery-4.jpg';
import gallery5Img from '../assets/images/gallery-5.jpg';
import gallery6Img from '../assets/images/gallery-6.jpg';

export const EVENT_META = {
  brand: 'TEDx KKW',
  tagline: 'Ideas Worth Spreading',
  dateIso: '2027-02-20T09:30:00+05:30',
  displayDate: 'February 20, 2027',
  timeRange: '09:30 AM — 05:30 PM IST',
  venue: 'KKW Campus Auditorium, Nashik',
  address: 'Hirabai Haridas Vidyanagari, Amrutdham, Nashik',
  email: 'tedxkkw@kkwagh.edu.in',
  phone: '+91 253 251 2876',
  heroImage: heroStageImg,
};

export const SPEAKERS = [
  {
    id: 'ananya-kulkarni',
    index: '01',
    name: 'Dr. Ananya Kulkarni',
    profession: 'AI Ethics & Neuroscientist',
    talkTitle: 'The Empathy Algorithm',
    sessionSlot: '10:15 AM',
    shortDesc: 'Human-centered neural interfaces that preserve cognitive agency.',
    fullBio:
      'Dr. Ananya Kulkarni directs research on brain-computer ethics and interpretable intelligence, exploring how engineers can embed consent and empathy into modern AI systems.',
    image: speaker1Img,
  },
  {
    id: 'vikramaditya-deshmukh',
    index: '02',
    name: 'Vikramaditya Deshmukh',
    profession: 'Urban Mobility Architect',
    talkTitle: 'Streets That Breathe',
    sessionSlot: '10:55 AM',
    shortDesc: 'Walkable transit corridors and climate-resilient civic squares.',
    fullBio:
      'Vikramaditya Deshmukh has redesigned over 40 kilometers of urban corridors across western India, transforming heat-trapped streets into living public spaces.',
    image: speaker2Img,
  },
  {
    id: 'elena-rostova',
    index: '03',
    name: 'Dr. Elena Rostova',
    profession: 'Quantum Materials Researcher',
    talkTitle: 'Computing at Absolute Zero',
    sessionSlot: '01:30 PM',
    shortDesc: 'Topological superconductors for ultra-low-energy computation.',
    fullBio:
      'Leading a cross-university cryogenics lab, Dr. Elena Rostova investigates fault-tolerant quantum states for next-generation scientific discovery.',
    image: speaker3Img,
  },
  {
    id: 'kabir-mehta',
    index: '04',
    name: 'Kabir Mehta',
    profession: 'Acoustic Ecologist & Filmmaker',
    talkTitle: 'Listening to Disappearing Worlds',
    sessionSlot: '02:10 PM',
    shortDesc: 'Archiving endangered natural soundscapes across the Western Ghats.',
    fullBio:
      'Using custom field arrays, Kabir Mehta documents acoustic biodiversity before urban noise erases centuries of ecological memory.',
    image: speaker4Img,
  },
  {
    id: 'meenakshi-iyer',
    index: '05',
    name: 'Prof. Meenakshi Iyer',
    profession: 'Space Propulsion Engineer',
    talkTitle: 'Small Satellites, Infinite Horizon',
    sessionSlot: '03:20 PM',
    shortDesc: 'University-built micro-propulsion for orbital climate telemetry.',
    fullBio:
      'A propulsion systems mentor, Prof. Meenakshi Iyer guides student teams from classroom equations to orbital micro-satellite launches.',
    image: speaker5Img,
  },
  {
    id: 'rohan-sen',
    index: '06',
    name: 'Rohan Sen',
    profession: 'Biomaterials Designer',
    talkTitle: 'Growing the Post-Plastic City',
    sessionSlot: '04:00 PM',
    shortDesc: 'Turning mycelium and crop waste into carbon-negative architecture.',
    fullBio:
      'Founder of a bio-fabrication studio, Rohan Sen partners with local farms to grow acoustic panels and modular building materials.',
    image: speaker6Img,
  },
];

export const SCHEDULE_ITEMS = [
  {
    id: 'checkin',
    time: '09:00 AM',
    period: 'Morning',
    tag: 'Check-In',
    title: 'Doors Open & Badge Check-In',
    speaker: 'Main Foyer',
    description: 'Attendee registration and morning coffee before auditorium doors close.',
  },
  {
    id: 'opening',
    time: '09:45 AM',
    period: 'Morning',
    tag: 'Opening',
    title: 'Opening Remarks & Theme Film',
    speaker: 'Main Stage',
    description: 'Welcome address introducing TEDx KKW and this year’s speaker cohort.',
  },
  {
    id: 'talk-1',
    time: '10:15 AM',
    period: 'Morning',
    tag: 'Talk 01',
    title: 'The Empathy Algorithm',
    speaker: 'Dr. Ananya Kulkarni',
    description: 'Designing human-centered intelligence that protects agency.',
  },
  {
    id: 'talk-2',
    time: '10:55 AM',
    period: 'Morning',
    tag: 'Talk 02',
    title: 'Streets That Breathe',
    speaker: 'Vikramaditya Deshmukh',
    description: 'Blueprints for cooler, walkable, human-scale cities.',
  },
  {
    id: 'salon',
    time: '11:45 AM',
    period: 'Morning',
    tag: 'Break',
    title: 'Makers Salon & Lunch',
    speaker: 'Atrium Commons',
    description: 'Interactive campus demos and open networking with speakers.',
  },
  {
    id: 'talk-3-4',
    time: '01:30 PM',
    period: 'Afternoon',
    tag: 'Session II',
    title: 'Quantum Frontiers & Acoustic Ecology',
    speaker: 'Dr. Elena Rostova · Kabir Mehta',
    description: 'Ultra-cold computing and endangered natural soundscapes.',
  },
  {
    id: 'talk-5-6',
    time: '03:20 PM',
    period: 'Afternoon',
    tag: 'Session III',
    title: 'Orbital Propulsion & Living Materials',
    speaker: 'Prof. Meenakshi Iyer · Rohan Sen',
    description: 'Student micro-satellites and regenerative bio-architecture.',
  },
  {
    id: 'closing',
    time: '04:45 PM',
    period: 'Afternoon',
    tag: 'Closing',
    title: 'Speaker Roundtable & Reception',
    speaker: 'Main Auditorium',
    description: 'Live audience Q&A followed by the evening campus reception.',
  },
];

export const SPONSOR_TIERS = [
  {
    tier: 'Presenting Partners',
    partners: [
      { name: 'Sahyadri Labs', code: 'SL' },
      { name: 'Veda Capital', code: 'VC' },
    ],
  },
  {
    tier: 'Supporting Partners',
    partners: [
      { name: 'Kala Studio', code: 'KS' },
      { name: 'Narmada Press', code: 'NP' },
      { name: 'Pulse Audio', code: 'PA' },
      { name: 'OrbitWorks', code: 'OW' },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'In the Spotlight',
    tag: 'Stage',
    span: 'md:col-span-7 md:row-span-2',
    aspect: 'aspect-[16/10] md:aspect-auto md:h-full',
    image: gallery1Img,
  },
  {
    id: 'g2',
    title: 'Full House',
    tag: 'Audience',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
    image: gallery2Img,
  },
  {
    id: 'g3',
    title: 'The Red Circle',
    tag: 'Stagecraft',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
    image: gallery3Img,
  },
  {
    id: 'g4',
    title: 'Backstage Prep',
    tag: 'Greenroom',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
    image: gallery4Img,
  },
  {
    id: 'g5',
    title: 'Atrium Dialogue',
    tag: 'Community',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
    image: gallery5Img,
  },
  {
    id: 'g6',
    title: 'Main Auditorium',
    tag: 'Venue',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
    image: gallery6Img,
  },
];
