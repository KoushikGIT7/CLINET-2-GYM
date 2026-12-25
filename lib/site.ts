export const site = {
  name: 'The Fit Garage',
  category: 'Physical fitness program',
  rating: 4.9,
  reviewCount: 108,
  phoneDisplay: '099162 45333',
  phoneHref: 'tel:+919916245333',
  whatsappNumber: '919916245333',
  address: {
    line1: 'Above FirstCry, Bresthwarpet',
    line2: 'Raichur, Karnataka 584101',
    plusCode: '6944+GG Raichur, Karnataka',
  },
  closingTime: '9:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Fit+Garage+Bresthwarpet+Raichur',
  mapsEmbed:
    'https://www.google.com/maps?q=The+Fit+Garage,+Bresthwarpet,+Raichur,+Karnataka+584101&output=embed',
  reviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Fit+Garage+Raichur+reviews',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const navLinks = [
  { href: '#results', label: 'Results' },
  { href: '#facilities', label: 'Floor' },
  { href: '#programs', label: 'Programs' },
  { href: '#membership', label: 'Membership' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
] as const

export const galleryCategories = ['Floor', 'Zones', 'Members'] as const

type GalleryImage = {
  src: string
  alt: string
  title: string
  category: (typeof galleryCategories)[number]
  span: string
  position?: string
}

export const galleryImages: GalleryImage[] = [
  { src: '/images/real/floor-bright.png', title: 'Strength floor', category: 'Floor', span: 'col-span-2 row-span-2', alt: 'Benches, barbells, bumper plates and dumbbell racks on the rubber floor' },
  { src: '/images/real/turf-zone.png', title: 'Turf lane', category: 'Zones', span: 'row-span-2', alt: 'The green turf functional lane with kettlebells, sled and medicine balls' },
  { src: '/images/real/coach-session.png', title: '1:1 coaching', category: 'Members', span: 'row-span-2', alt: 'A coach checking in with a member between sets' },
  { src: '/images/real/mural-split.png', title: 'The mural wall', category: 'Zones', span: 'col-span-2', position: '80% 50%', alt: 'The dumbbell wall in front of the lightning mural and cage' },
  { src: '/images/real/boxing-bag.png', title: 'Boxing corner', category: 'Zones', span: 'row-span-2', alt: 'The red and black Power Life heavy bag with gloves' },
  { src: '/images/real/coach-trapbar.png', title: 'Trap bar day', category: 'Members', span: 'row-span-2', alt: 'A lifter in a belt gripping a loaded trap bar' },
  { src: '/images/real/member-rack.png', title: 'At the rack', category: 'Members', span: 'row-span-2', alt: 'A member lifting a pair of dumbbells off the rack' },
  { src: '/images/floor.jpg', title: 'Racks & benches', category: 'Floor', span: 'row-span-2', alt: 'Power racks and red benches with the No Pain No Gain wall' },
]

// AI-generated representative transformation previews: replace with real member photos before launch.
export const transformations = [
  {
    src: '/images/transform-fatloss.jpg',
    name: 'Rahul K.',
    goal: 'Fat Loss',
    program: 'Fat loss & conditioning',
    weeks: 20,
    result: '-14kg',
    summary: 'Dropped stubborn belly fat while preserving lean strength on a sustainable calorie deficit.',
  },
  {
    src: '/images/transform-fattofit.jpg',
    name: 'Sneha R.',
    goal: 'Fat to Fit',
    program: 'Fat to fit recomposition',
    weeks: 18,
    result: '-11kg',
    summary: 'Rebuilt posture, stamina and full-body tone with 4x/week coached strength and turf work.',
  },
  {
    src: '/images/transform-musclegain.jpg',
    name: 'Karthik V.',
    goal: 'Muscle Gain',
    program: 'Hypertrophy & strength',
    weeks: 24,
    result: '+9kg',
    summary: 'Added lean mass across shoulders, chest and back with progressive overload and high-protein nutrition.',
  },
] as const

export const testimonials = [
  {
    name: 'Arjun M.',
    tag: 'Member · Strength program',
    photo: '/images/client-1.png',
    quote: 'Best gym in Raichur, hands down. The coach fixed my squat in one session and I added 30 kilos in four months.',
  },
  {
    name: 'Priya S.',
    tag: 'Member · Fat loss',
    photo: '/images/client-2.png',
    quote: 'I was nervous walking in. Nobody judged, everyone helped. Down two sizes and I actually look forward to evenings now.',
  },
  {
    name: 'Ravi D.',
    tag: 'Member · General fitness',
    photo: '/images/client-3.png',
    quote: 'Clean floor, real equipment and no waiting for racks. At 45 I feel stronger than I did at 30.',
  },
] as const

export const trainers = [
  {
    name: 'Vikram Reddy',
    role: 'Head Strength Coach',
    category: 'Strength',
    experience: '8+ yrs',
    src: '/images/real/coach-trapbar.png',
    alt: 'Coach Vikram setting up on a loaded trap bar',
    bio: 'Teaches squat, bench, and deadlift mechanics from day one so beginners lift safely and lifters hit new PRs.',
    specialties: ['Barbell Strength', 'Form Correction', 'Powerlifting'],
    availability: 'Morning & Evening',
  },
  {
    name: 'Imran Khan',
    role: 'Fat Loss & Conditioning',
    category: 'Fat loss',
    experience: '6+ yrs',
    src: '/images/coaching.jpg',
    alt: 'Coach Imran guiding a conditioning session',
    bio: 'Combines heavy compound lifts with turf sleds, boxing rounds, and realistic home-food nutrition targets.',
    specialties: ['Fat Loss', 'Turf & Boxing', 'Metabolic HIIT'],
    availability: 'Morning & Evening',
  },
  {
    name: 'Meera Nair',
    role: 'Hypertrophy & Mobility',
    category: 'Hypertrophy',
    experience: '5+ yrs',
    src: '/images/real/coach-session.png',
    alt: 'Coach Meera checking in with a member between bench sets',
    bio: 'Builds sustainable muscle-building splits and posture-first mobility plans tailored around work schedules.',
    specialties: ['Muscle Gain', 'Body Recomp', 'Mobility'],
    availability: 'Evening & Weekend',
  },
] as const
