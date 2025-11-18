import React, { useState, useEffect, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon } from '../components/Icon';
import Banner from '../components/Banner';
import StructuredData from '../components/StructuredData';

interface FAQItemProps {
  question: string;
  children: ReactNode;
  startOpen?: boolean;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, children, startOpen = false }) => {
  const [isOpen, setIsOpen] = useState(startOpen);

  return (
    <div className="border-b border-gray-200 dark:border-slate-700">
      <button
        className="flex justify-between items-center w-full py-4 text-left text-lg font-semibold text-brand-dark dark:text-brand-light"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-4 text-brand-secondary dark:text-slate-300 leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
};

const Activities: React.FC = () => {
  useEffect(() => {
    document.title = 'Fun Activities for Dads and Kids | Bonding Ideas & DIY Projects | Unique Dady';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Looking for fun dad activities with kids? Explore our list of 15+ indoor, outdoor, and DIY project ideas designed to create lasting memories. Perfect for fun family time!');
  }, []);
  
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are some fun indoor activities for dads and kids?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Build an epic pillow fort, conduct kitchen science experiments like a baking soda volcano, host an indoor camping trip in the living room, have a board game marathon, or create a stop-motion movie with LEGOs and a smartphone."
        }
      },
      {
        "@type": "Question",
        "name": "What are good outdoor activities for families?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Organize a neighborhood scavenger hunt, build a backyard obstacle course, go stargazing on a clear night, go on a 'photo walk' where kids are the photographers, or have a fun water fight while washing the car."
        }
      },
      {
        "@type": "Question",
        "name": "What are some simple DIY projects for dads to do with kids?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Create a bird feeder from a plastic bottle, build structures with marshmallows and toothpicks, make a family time capsule, construct a pool noodle catapult, or design a personalized LEGO creation station."
        }
      }
    ]
  };

  return (
    <>
      <StructuredData data={faqData} />
      <Banner 
        title="Fun Things Dads Can Do with Kids"
        subtitle="Time is the most valuable gift you can give. Here’s a list of awesome, screen-free dad activities with kids to spark joy, creativity, and unforgettable family bonding."
      />
      <div className="bg-white dark:bg-brand-dark dark:border dark:border-slate-700 p-8 md:p-12 rounded-xl shadow-lg max-w-4xl mx-auto space-y-12">
        {/* Indoor Activities Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🏠 Indoor Adventures</h2>
          <img 
            src="https://picsum.photos/seed/indoor-fun/800/400" 
            alt="Two happy children peeking out from the entrance of a homemade pillow fort in their living room." 
            className="rounded-lg shadow-md w-full h-auto object-cover my-6"
          />
          <div className="space-y-2">
            <FAQItem question="1. Build an Epic Pillow Fort" startOpen>
              <p><strong>Steps:</strong> Gather every pillow and blanket. Use chairs and the sofa as anchors. Use lighter blankets for the roof and secure with clothespins. For advanced techniques, see our <Link to="/article/pillow-fort-architecture-101" className="text-brand-primary font-semibold hover:underline">Pillow Fort Architecture guide</Link>. The most important rule? No grown-ups allowed without the secret password.</p>
              <p className="mt-2 font-semibold">Photo Op: A shot from inside the fort, with faces lit by a flashlight, looking out the "door."</p>
            </FAQItem>
            <FAQItem question="2. Kitchen Science Lab">
              <p><strong>Steps:</strong> Make a classic baking soda and vinegar volcano in a bottle. Create non-Newtonian "oobleck" with cornstarch and water. It's messy, educational, and feels like magic.</p>
              <p className="mt-2 font-semibold">Photo Op: The moment of the volcanic eruption, capturing your kids' amazed expressions.</p>
            </FAQItem>
            <FAQItem question="3. Host an Indoor Camping 'Trip'">
              <p><strong>Steps:</strong> Set up a small tent or your pillow fort in the living room. Make "s'mores" in the microwave or oven. Tell spooky (but not too spooky) stories with a flashlight under your chin. Sleep in sleeping bags on the floor.</p>
              <p className="mt-2 font-semibold">Photo Op: Everyone in their sleeping bags, mugs of hot cocoa in hand.</p>
            </FAQItem>
            <FAQItem question="4. Board Game Marathon">
              <p><strong>Steps:</strong> Let each family member pick one game. Create a simple "championship" bracket. Make snacks and put on a fun playlist. The winner gets bragging rights (and maybe doesn't have to do a chore).</p>
              <p className="mt-2 font-semibold">Photo Op: An overhead shot of the game board mid-play, with everyone's hands reaching for pieces.</p>
            </FAQItem>
            <FAQItem question="5. Create a Stop-Motion Movie">
              <p><strong>Steps:</strong> Use a smartphone and a free stop-motion app. Create characters out of LEGOs or clay. Move them a tiny bit, take a picture, and repeat. Add voiceovers later for a hilarious final product.</p>
              <p className="mt-2 font-semibold">Photo Op: A behind-the-scenes shot of the "set" with the tiny characters and the phone camera ready to shoot.</p>
            </FAQItem>
          </div>
        </section>

        {/* Outdoor Activities Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🌳 Outdoor Escapades</h2>
          <img 
            src="https://picsum.photos/seed/outdoor-fun/800/400" 
            alt="Father and child examining a leaf together on a nature walk in a forest." 
            className="rounded-lg shadow-md w-full h-auto object-cover my-6"
          />
          <div className="space-y-2">
              <FAQItem question="6. Neighborhood Scavenger Hunt">
                  <p><strong>Steps:</strong> Create a list of 15-20 things for your kids to find. Examples: "something red," "a smooth rock," "a house with a blue door," "a pinecone." The first one to find everything wins.</p>
                  <p className="mt-2 font-semibold">Photo Op: The kids proudly displaying their collection of scavenged treasures at the end.</p>
              </FAQItem>
              <FAQItem question="7. Build a Backyard Obstacle Course">
                  <p><strong>Steps:</strong> Use what you have! Crawl under a patio table, jump over a row of shoes, army-crawl under a blanket, throw a ball into a bucket. Time each other with a stopwatch to see who's the fastest.</p>
                  <p className="mt-2 font-semibold">Photo Op: A mid-air action shot of someone jumping over an obstacle.</p>
              </FAQItem>
              <FAQItem question="8. Stargazing 101">
                  <p><strong>Steps:</strong> On a clear night, lay a blanket in the backyard. Use a stargazing app to identify constellations and planets. Make up your own stories for the star patterns you see.</p>
                  <p className="mt-2 font-semibold">Photo Op: A silhouette of your family looking up at the night sky.</p>
              </FAQItem>
              <FAQItem question="9. Go on a 'Photo Walk'">
                  <p><strong>Steps:</strong> Give your kids an old digital camera or a durable kids' camera. Go for a walk and let them be the photographers. The theme can be "cool bugs," "interesting flowers," or "funny shapes." You'll be amazed at what they see from their perspective.</p>
                  <p className="mt-2 font-semibold">Photo Op: A picture of your child, seriously concentrating as they line up the perfect shot.</p>
              </FAQItem>
              <FAQItem question="10. Wash the Car (and Have a Water Fight)">
                  <p><strong>Steps:</strong> Give everyone a sponge and a job. The real goal isn't a spotless car; it's the inevitable water fight that breaks out. Just "accidentally" spray the hose in their direction and let the fun begin.</p>
                  <p className="mt-2 font-semibold">Photo Op: A picture of everyone laughing and soaking wet, with a half-washed, bubbly car in the background.</p>
              </FAQItem>
          </div>
        </section>
        
        {/* DIY Projects Section */}
        <section>
          <h2 className="text-3xl font-bold text-brand-primary mb-4 border-b dark:border-slate-600 pb-2">🎨 5 DIY Projects Dads Can Build with Kids</h2>
          <p className="text-brand-secondary dark:text-slate-300 mb-6">These <span className="font-semibold">DIY dad projects</span> are perfect for a weekend. They're simple, fun, and provide great learning opportunities.</p>
           <img 
            src="https://picsum.photos/seed/diy-fun/800/400" 
            alt="Close-up of a dad and child's hands working together to paint a wooden birdhouse." 
            className="rounded-lg shadow-md w-full h-auto object-cover my-6"
          />
          <div className="space-y-2">
              <FAQItem question="1. The Classic Bottle Bird Feeder">
                  <p><strong>Materials:</strong> An empty 2-liter plastic bottle, two wooden spoons, twine, birdseed.</p>
                  <p><strong>Steps:</strong> 1. Clean and dry the bottle. 2. Cut small holes on opposite sides of the bottle, large enough to push a wooden spoon through. Make one hole slightly lower than the other so the seed spills onto the spoon's scoop. 3. Repeat for the second spoon lower down. 4. Fill with birdseed. 5. Tie twine around the neck to hang it.</p>
                  <p className="mt-2"><strong>What They'll Learn:</strong> Basic engineering, caring for animals, and patience.</p>
              </FAQItem>
              <FAQItem question="2. Marshmallow & Toothpick Structures">
                  <p><strong>Materials:</strong> A bag of mini marshmallows, a box of toothpicks.</p>
                  <p><strong>Steps:</strong> 1. Use marshmallows as the "joints" and toothpicks as the "beams." 2. Start by building simple shapes like squares and triangles. 3. Combine them to create 3D cubes, pyramids, and geodesic domes. Challenge them to build the tallest or strongest structure.</p>
                  <p className="mt-2"><strong>What They'll Learn:</strong> Geometry, structural integrity, and problem-solving.</p>
              </FAQItem>
              <FAQItem question="3. A Simple 'Time Capsule'">
                  <p><strong>Materials:</strong> A shoebox or large jar, paper, pens, small toys, photos.</p>
                  <p><strong>Steps:</strong> 1. Have everyone write a letter to their future self. 2. Ask them to answer questions like "What's your favorite food?" or "Who is your best friend?". 3. Include a current family photo and a small, significant toy. 4. Decorate the box, seal it, and write "Do Not Open Until [Future Date]" on it. Hide it somewhere safe.</p>
                  <p className="mt-2"><strong>What They'll Learn:</strong> Concept of time, self-reflection, and creating memories.</p>
              </FAQItem>
              <FAQItem question="4. Pool Noodle Catapult">
                  <p><strong>Materials:</strong> A pool noodle, duct tape, a plastic cup, rubber bands, marshmallows (for ammo).</p>
                  <p><strong>Steps:</strong> 1. Bend the pool noodle into a "U" shape and secure the ends together with duct tape to form the base. 2. Tape the plastic cup to one end of a second pool noodle piece (the launching arm). 3. Attach the launching arm to the base using heavy-duty rubber bands. 4. Pull back, load a marshmallow, and launch!</p>
                  <p className="mt-2"><strong>What They'll Learn:</strong> Physics basics (leverage, tension, trajectory).</p>
              </FAQItem>
              <FAQItem question="5. Personalized LEGO Creation Station">
                  <p><strong>Materials:</strong> A large LEGO baseplate, a small table or wooden board, strong glue (like E6000), various LEGO bricks.</p>
                  <p><strong>Steps:</strong> 1. Glue the baseplate firmly onto the surface of the table or board. Let it dry completely. 2. Use other bricks to build small containers or walls directly onto the baseplate to hold different types of LEGO pieces. This is a simple, fun way to organize pieces and create a dedicated building zone.</p>
                  <p className="mt-2"><strong>What They'll Learn:</strong> Organization, planning, and design.</p>
              </FAQItem>
          </div>
        </section>

        {/* Social Share Callout */}
        <div className="bg-brand-light/60 dark:bg-slate-800/60 p-6 rounded-lg text-center mt-12">
          <h3 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2">Share Your Creations!</h3>
          <p className="text-brand-secondary dark:text-slate-300 mb-4">Did you build an awesome fort or a cool catapult? We'd love to see it! Share your photos on social media with the hashtag #UniqueDadyProjects.</p>
        </div>
      </div>
    </>
  );
};

export default Activities;
