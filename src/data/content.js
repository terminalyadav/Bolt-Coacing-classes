/**
 * Single source of truth for all site content.
 * Editing copy, faculty, testimonials etc. happens here — components stay presentational.
 */

export const CONTACT = {
  phonePrimary: '8949155457',
  phoneSecondary: '7003858257',
  whatsapp: '918949155457', // wa.me format (country code + number, no symbols)
  addressLines: ['69, Nil Ratan Mukherjee Road,', 'Shibpur, Howrah – 711102, W.B.'],
  // Google Maps embed for Shibpur, Howrah (place search keeps it resilient without an API key)
  mapEmbed:
    'https://www.google.com/maps?q=Nil+Ratan+Mukherjee+Road,+Shibpur,+Howrah,+711102&output=embed',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Classes', href: '#classes' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export const OFFERINGS = [
  {
    icon: '📖',
    title: 'Classes 1–10',
    tag: 'All Boards',
    desc: 'CBSE, ICSE & WB Board — concept-first teaching that builds rock-solid fundamentals.',
    cta: null,
  },
  {
    icon: '🏆',
    title: 'Competitive Exam Prep',
    tag: 'Foundation',
    desc: 'Early foundation building for scholarships, olympiads and entrance exams.',
    cta: null,
  },
  {
    icon: '🚀',
    title: 'Coming Soon: 11th–12th',
    tag: 'NEET & JEE',
    desc: 'Advanced batches for NEET & JEE aspirants launching soon. Reserve your seat early.',
    cta: 'Pre-register',
  },
];

export const FACULTY = [
  {
    name: 'Rahul',
    qualification: 'B.Tech',
    badges: ['Railway Selected', 'SSC Qualified'],
    subjects: 'Mathematics, Reasoning, Science',
    initials: 'R',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Sapana',
    qualification: 'M.Sc',
    badges: ['NEET Qualified'],
    subjects: 'Biology, Chemistry',
    initials: 'S',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Priyanka',
    qualification: 'Pursuing BAMS',
    badges: ['NEET Qualified'],
    subjects: 'Biology, Science',
    initials: 'P',
    color: 'from-rose-500 to-pink-600',
  },
  {
    name: 'Asha',
    qualification: 'Pursuing BBA LL.B',
    badges: ['CSEET Foundation Qualified'],
    subjects: 'English, Social Studies',
    initials: 'A',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Abhilasha',
    qualification: 'Pursuing BBA HM',
    badges: ['Foundation Mentor'],
    subjects: 'English, Aptitude',
    initials: 'A',
    color: 'from-violet-500 to-purple-600',
  },
];

export const WHY_US = [
  {
    icon: 'GraduationCap',
    title: 'Expert & Qualified Teachers',
    desc: 'Learn from selected, exam-tested mentors who know what it takes to succeed.',
  },
  {
    icon: 'LineChart',
    title: 'Regular Tests & Tracking',
    desc: 'Weekly assessments with detailed performance reports for every student.',
  },
  {
    icon: 'Users',
    title: 'Small Batches, Personal Attention',
    desc: 'Limited seats per batch so no doubt ever goes unanswered.',
  },
  {
    icon: 'IndianRupee',
    title: 'Affordable Fees, Maximum Results',
    desc: 'Premium coaching that stays within every family’s reach.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'My son’s maths improved dramatically in just two months. The teachers explain till the concept truly clicks.',
    name: 'Sunita Sharma',
    role: 'Parent of Class 8 student',
    stars: 5,
  },
  {
    quote:
      'Small batches mean I can ask anything without hesitation. BOLT made science my favourite subject!',
    name: 'Aritra Das',
    role: 'Class 10 student',
    stars: 5,
  },
  {
    quote:
      'Regular tests kept my daughter consistent all year. Her board exam preparation has never been stronger.',
    name: 'Md. Imran',
    role: 'Parent of Class 9 student',
    stars: 5,
  },
  {
    quote:
      'Affordable, professional and genuinely caring faculty. Highly recommend BOLT to every parent in Howrah.',
    name: 'Reshma Begum',
    role: 'Parent of Class 6 student',
    stars: 5,
  },
];

export const CLASS_OPTIONS = [
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
  'Competitive Exam',
];

export const BOARD_OPTIONS = ['CBSE', 'ICSE', 'WB Board', 'Other'];
