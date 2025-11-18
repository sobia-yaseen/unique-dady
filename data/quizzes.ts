import { Quiz } from '../types';

export const QUIZZES: Quiz[] = [
  {
    slug: 'toddler-knowledge-quiz',
    title: 'How Well Do You Know Your Toddler?',
    emoji: '🧐',
    description: 'They are a mystery wrapped in an enigma, covered in jelly. Test your knowledge of the tiny tyrant running your life.',
    image: 'https://picsum.photos/seed/quiz1/600/400',
    questions: [
      {
        questionText: 'Your toddler suddenly goes completely silent. What is the most likely reason?',
        options: [
          { text: 'They are peacefully napping.', isCorrect: false },
          { text: 'They are drawing a masterpiece on the living room wall with a permanent marker.', isCorrect: true },
          { text: 'They are contemplating the meaning of life.', isCorrect: false },
          { text: 'They are quietly organizing their toys.', isCorrect: false },
        ],
        explanation: 'Silence is the universal sign of toddler mischief. A quiet toddler is a suspicious toddler.',
      },
      {
        questionText: 'You serve your toddler their favorite food. What is their most probable reaction?',
        options: [
          { text: 'They eat it with gusto and ask for more.', isCorrect: false },
          { text: 'They thank you for the delicious meal.', isCorrect: false },
          { text: 'They declare it "yucky" and demand a completely different, non-existent food.', isCorrect: true },
          { text: 'They carefully inspect it for microscopic imperfections.', isCorrect: false },
        ],
        explanation: 'A toddler\'s favorite food is a theoretical concept that changes daily. Yesterday\'s delicacy is today\'s poison.',
      },
      {
        questionText: 'What is the primary function of a cardboard box?',
        options: [
          { text: 'To hold the expensive toy that came inside it.', isCorrect: false },
          { text: 'Recycling.', isCorrect: false },
          { text: 'A spaceship, race car, castle, and hat, all at once.', isCorrect: true },
          { text: 'Storage.', isCorrect: false },
        ],
        explanation: 'The box is always, without exception, more interesting than the toy it contained.',
      },
      {
        questionText: 'Your toddler needs to put on their shoes to leave the house. You should prepare for:',
        options: [
          { text: 'A swift and efficient departure.', isCorrect: false },
          { text: 'A sudden, urgent need to tell you a long, incomprehensible story.', isCorrect: true },
          { text: 'Eager cooperation.', isCorrect: false },
          { text: 'Them finding their shoes and putting them on correctly.', isCorrect: false },
        ],
        explanation: 'The act of leaving the house is a toddler\'s nemesis. They will deploy all delay tactics in their arsenal.',
      },
    ],
    results: [
      {
        scoreRange: [0, 50],
        title: 'New Recruit',
        description: 'You\'re just starting your tour of duty in Toddler Town. You\'re often baffled by their logic, but you\'re learning fast! Keep your sense of humor handy.',
        link: { text: 'Check out our Parenting Guide for tips', path: '/parenting' },
      },
      {
        scoreRange: [51, 80],
        title: 'Seasoned Veteran',
        description: 'You\'ve seen things. You know that "I want a snack" can mean anything from "I am hungry" to "I am sad." You\'re fluent in Toddler-ese and can anticipate a meltdown from a mile away.',
      },
      {
        scoreRange: [81, 100],
        title: 'Toddler Whisperer',
        description: 'Are you sure you\'re not a toddler in a dad\'s body? You have an uncanny understanding of their mysterious ways. You probably know where that missing sock is, don\'t you?',
        link: { text: 'You\'ve earned a laugh. Try the Dad Joke generator!', path: '/dad-jokes' },
      },
    ],
  },
  {
    slug: 'dad-joke-quiz',
    title: 'The Ultimate Dad Joke Quiz',
    emoji: '🤣',
    description: 'Do your jokes elicit groans of agony or cheers of delight? Test your knowledge of the sacred art of dad humor.',
    image: 'https://picsum.photos/seed/quiz2/600/400',
    questions: [
      {
        questionText: 'Why did the scarecrow win an award?',
        options: [
          { text: 'Because he was scary.', isCorrect: false },
          { text: 'He had a lot of friends in the field.', isCorrect: false },
          { text: 'Because he was outstanding in his field.', isCorrect: true },
          { text: 'He was a man of straw.', isCorrect: false },
        ],
        explanation: 'A classic pun structure. "Outstanding" is the key play on words. This is peak dad humor.',
      },
      {
        questionText: 'What do you call a fake noodle?',
        options: [
          { text: 'A fraud-uccine.', isCorrect: false },
          { text: 'An impasta.', isCorrect: true },
          { text: 'A spag-lie-tti.', isCorrect: false },
          { text: 'A penne-pretender.', isCorrect: false },
        ],
        explanation: 'Simple, effective, and guaranteed to make someone groan. A perfect dad joke.',
      },
      {
        questionText: 'I\'m reading a book on anti-gravity. It\'s...',
        options: [
          { text: '...really uplifting.', isCorrect: false },
          { text: '...hard to get into.', isCorrect: false },
          { text: '...impossible to put down.', isCorrect: true },
          { text: '...over my head.', isCorrect: false },
        ],
        explanation: 'This joke uses a literal interpretation of a common phrase, a hallmark of the genre.',
      },
      {
        questionText: 'A proper dad response to "I\'m hungry" is:',
        options: [
          { text: '"Let\'s get you a snack."', isCorrect: false },
          { text: '"Dinner will be ready soon."', isCorrect: false },
          { text: '"Hi Hungry, I\'m Dad."', isCorrect: true },
          { text: '"What would you like to eat?"', isCorrect: false },
        ],
        explanation: 'This is the sacred vow of dad-jokery. It is the first and most important rule.',
      },
    ],
    results: [
      {
        scoreRange: [0, 50],
        title: 'Pun Apprentice',
        description: 'Your dad joke journey is just beginning. You see the potential, but you haven\'t fully embraced the groan. Don\'t worry, you\'ll get there!',
        link: { text: 'Study up with our Dad Joke Generator', path: '/dad-jokes' },
      },
      {
        scoreRange: [51, 80],
        title: 'Joke Journeyman',
        description: 'You\'ve got a solid repertoire and your timing is getting good. You probably have a favorite pun that you use a little too often. Keep honing your craft!',
      },
      {
        scoreRange: [81, 100],
        title: 'Certified Pun Master',
        description: 'Your family probably sighs every time you open your mouth. You are a walking, talking master of the dad joke. Wear this title with pride. You\'ve earned it.',
        link: { text: 'Read about the Art of the Dad Joke', path: '/article/art-of-the-dad-joke' },
      },
    ],
  },
  {
    slug: 'newborn-know-how-quiz',
    title: 'The Newborn Know-How Quiz',
    emoji: '🍼',
    description: 'Swaddling, sleeping, soothing... how sharp are your newborn skills? Test your knowledge on the essentials of the fourth trimester.',
    image: 'https://picsum.photos/seed/quiz3/600/400',
    questions: [
      {
        questionText: 'What is the "golden rule" for safe baby sleep, often called the ABCs?',
        options: [
          { text: 'Alone, on their Back, in a Crib.', isCorrect: true },
          { text: 'Always with a soft Blanket for Comfort.', isCorrect: false },
          { text: 'On their Tummy to prevent choking.', isCorrect: false },
          { text: 'In bed with parents for easy feeding.', isCorrect: false },
        ],
        explanation: 'The ABCs of safe sleep are crucial: Alone, on their Back, in a Crib (or bassinet). Blankets, pillows, and toys are suffocation hazards.',
      },
      {
        questionText: 'A "dream feed" is when you...',
        options: [
          { text: 'Feed the baby while they are mostly asleep.', isCorrect: true },
          { text: 'Give the baby an extra large bottle before bed.', isCorrect: false },
          { text: 'Have a pleasant dream about getting more sleep.', isCorrect: false },
          { text: 'Let the baby sleep through a scheduled feeding.', isCorrect: false },
        ],
        explanation: 'A dream feed is a late-night feeding you give the baby while they are mostly asleep, in hopes it will help them sleep a longer stretch.',
      },
      {
        questionText: 'What are "hunger cues" a baby might show before they start crying?',
        options: [
          { text: 'Stretching their legs and arms.', isCorrect: false },
          { text: 'Putting hands to their mouth, rooting, and making sucking motions.', isCorrect: true },
          { text: 'Closing their eyes tightly.', isCorrect: false },
          { text: 'Wiggling their toes rapidly.', isCorrect: false },
        ],
        explanation: 'Crying is a late sign of hunger. Early cues include rooting (turning their head to find the nipple), sucking on hands, and making little mouth movements.',
      },
      {
        questionText: 'The "witching hour" typically refers to:',
        options: [
          { text: 'The hour after midnight when babies sleep the soundest.', isCorrect: false },
          { text: 'A magical time when the baby cleans its own room.', isCorrect: false },
          { text: 'A period of intense, often inconsolable fussiness in the late afternoon/evening.', isCorrect: true },
          { text: 'The time when babies are most likely to have a diaper blowout.', isCorrect: false },
        ],
        explanation: 'The "witching hour" is that infamous, fussy period many newborns have in the evening, often due to being overtired or overstimulated from the day.',
      },
    ],
    results: [
      {
        scoreRange: [0, 50],
        title: 'Expectant Father',
        description: 'You\'re learning the ropes! This is tough stuff, but you\'re getting prepared. Keep studying, you\'ll be a pro in no time.',
        link: { text: 'Check out our Guides for New Dads', path: '/articles/new-dads' },
      },
      {
        scoreRange: [51, 80],
        title: 'Rookie of the Year',
        description: 'You\'ve got the basics down! You\'ve clearly been doing your homework and are ready for the challenge. You can handle a swaddle and a spit-up with confidence.',
      },
      {
        scoreRange: [81, 100],
        title: 'Newborn Whisperer',
        description: 'You\'re a natural! You\'re in tune with a newborn\'s needs and can tell a hunger cry from a tired cry from a mile away. You\'re ready for anything.',
        link: { text: 'You\'ve mastered the newborn, now for the toddler!', path: '/quiz/toddler-knowledge-quiz' },
      },
    ],
  },
  {
    slug: 'dad-gear-guru-quiz',
    title: 'Are You a Dad Gear Guru?',
    emoji: '⚙️',
    description: 'From car seats to carriers, you need a lot of stuff. Test your knowledge of the essential gear that makes dad life easier.',
    image: 'https://picsum.photos/seed/quiz4/600/400',
    questions: [
      {
        questionText: 'According to safety experts, a child should remain in a rear-facing car seat until they...',
        options: [
          { text: 'Reach their first birthday.', isCorrect: false },
          { text: 'Reach the maximum height or weight for the seat\'s rear-facing limits.', isCorrect: true },
          { text: 'Can touch the vehicle\'s back seat with their feet.', isCorrect: false },
          { text: 'Are old enough to ask to be turned around.', isCorrect: false },
        ],
        explanation: 'Safety guidelines recommend keeping children rear-facing for as long as possible, as it\'s the safest position. Always follow the seat manufacturer\'s limits.',
      },
      {
        questionText: 'A "5-point harness" is a key safety feature on which two products?',
        options: [
          { text: 'Baby swings and high chairs.', isCorrect: false },
          { text: 'Cribs and bassinets.', isCorrect: false },
          { text: 'Car seats and most strollers.', isCorrect: true },
          { text: 'Baby carriers and walkers.', isCorrect: false },
        ],
        explanation: 'A 5-point harness secures a child at both shoulders, both hips, and between the legs, providing the best protection in car seats and strollers.',
      },
      {
        questionText: 'What does "TOG" stand for in the context of baby sleep sacks?',
        options: [
          { text: 'Thermal Overall Grade.', isCorrect: true },
          { text: 'Tired-Out Garment.', isCorrect: false },
          { text: 'Time of Goodnight.', isCorrect: false },
          { text: 'Totally Organic Gear.', isCorrect: false },
        ],
        explanation: 'TOG stands for Thermal Overall Grade and is a rating system that tells you how warm a sleep sack is, helping you dress your baby appropriately for the room temperature.',
      },
      {
        questionText: 'When it comes to diaper pails, what is the main advantage of a system that uses a continuous liner or bags?',
        options: [
          { text: 'It\'s more eco-friendly.', isCorrect: false },
          { text: 'It provides better odor control by sealing each diaper individually.', isCorrect: true },
          { text: 'It\'s usually much cheaper to buy refills for.', isCorrect: false },
          { text: 'It holds more diapers than other types.', isCorrect: false },
        ],
        explanation: 'The primary benefit of diaper pails like the Diaper Genie or Ubbi is their advanced odor-locking technology, which often involves sealing diapers away to contain smells.',
      },
    ],
    results: [
      {
        scoreRange: [0, 50],
        title: 'Gear Novice',
        description: 'The world of baby gear is overwhelming! You\'re just getting started, but you\'ll be an expert on stroller wheel diameters in no time.',
        link: { text: 'Check out our Gear Reviews', path: '/reviews' },
      },
      {
        scoreRange: [51, 80],
        title: 'Gadget Aficionado',
        description: 'You\'ve done your research! You know your way around a travel system and aren\'t afraid of an instruction manual. Your baby is safe and stylish.',
      },
      {
        scoreRange: [81, 100],
        title: 'Certified Gear Guru',
        description: 'You\'re the dad everyone asks for recommendations. You probably have a spreadsheet comparing product specs. Well done, your gear game is on point!',
        link: { text: 'Time to level up your Joke Game!', path: '/quiz/dad-joke-quiz' },
      },
    ],
  },
];
