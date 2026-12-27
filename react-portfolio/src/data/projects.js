// Every project on the site lives here. Add an entry and it shows up on the
// home board, in its project list, and in search.
//
// area:   'web' | 'game'  -> which project list it belongs to
// column: 'sites' | 'games' | 'tools' -> which home board column it sits in
export const projects = [
  {
    key: 'WEB-1',
    slug: 'gojo-tickets',
    title: 'Gojo Tickets',
    area: 'web',
    column: 'sites',
    kind: 'Web app',
    tech: [],
    thumb: '/thumbs/gojo-tickets.jpg',
    description: [
      'A free and simplistic alternative to popular ticketing systems such as Zendesk or JIRA.',
    ],
    links: [{ label: 'Visit site', href: 'https://gojotickets.com' }],
  },
  {
    key: 'WEB-2',
    slug: 'devops-resume',
    title: 'DevOps Resume Site',
    area: 'web',
    column: 'sites',
    kind: 'Static site',
    tech: ['Terraform', 'AWS S3', 'CloudFront', 'GitHub Actions'],
    thumb: '/thumbs/devops-resume.jpg',
    description: [
      "A static resume site hosted on AWS S3 and CloudFront, provisioned entirely with Terraform and deployed automatically via GitHub Actions on every push to main. The site itself is intentionally simple. It's a showcase of infrastructure-as-code and CI/CD pipeline skills rather than front-end design.",
    ],
    links: [
      { label: 'Visit site', href: 'https://d2sl51vyca4dry.cloudfront.net/' },
      { label: 'View code', href: 'https://github.com/JonathanSavastano/devops-resume' },
    ],
  },
  {
    key: 'WEB-3',
    slug: 'slc-simple-sites',
    title: 'SLC Simple Sites',
    area: 'web',
    column: 'sites',
    kind: 'Marketing site',
    tech: [],
    thumb: '/thumbs/slc-simple-sites.jpg',
    description: ['This is my personal website to advertise a website building service.'],
    links: [{ label: 'Visit site', href: 'https://slcsimplesites.com' }],
  },
  {
    key: 'WEB-4',
    slug: 'e-commerce',
    title: 'E-Commerce Website',
    area: 'web',
    column: 'sites',
    kind: 'Web app',
    tech: ['React'],
    thumb: '/thumbs/e-commerce.jpg',
    description: ['An online store built with React. The video walks through it.'],
    video: '/ECommerce.mp4',
  },
  {
    key: 'WEB-5',
    slug: 'todo',
    title: 'To Do List App',
    area: 'web',
    column: 'sites',
    kind: 'Web app',
    tech: ['Drag and drop', 'Local storage'],
    thumb: '/thumbs/todo.jpg',
    description: [
      'Here is an example of using Create, Read, Update, Delete (CRUD) in a simple drag and drop to do list application. Now with local storage!',
    ],
    video: '/Todo.mp4',
  },
  {
    key: 'WEB-6',
    slug: 'town',
    title: 'TOWN Restaurant',
    area: 'web',
    column: 'sites',
    kind: 'Course project',
    tech: [],
    thumb: '/thumbs/town.jpg',
    description: [
      'This is a fake website made for an imagined Chinese restaurant that I made for my web development course.',
    ],
    video: '/Town.mp4',
  },
  {
    key: 'WEB-7',
    slug: 'words-per-minute',
    title: 'Words Per Minute Counter',
    area: 'web',
    column: 'tools',
    kind: 'Browser tool',
    tech: ['JavaScript'],
    thumb: '/thumbs/wpm.jpg',
    description: [
      'This application will count your words per minute. Click generate to get a passage. Your time begins when you click into the text box, and when you click stop it will give you a count.',
    ],
    links: [{ label: 'Launch WPM', href: '/wpm.html' }],
  },
  {
    key: 'WEB-8',
    slug: 'weather',
    title: 'Weather Application',
    area: 'web',
    column: 'tools',
    kind: 'Browser tool',
    tech: ['JavaScript', 'OpenWeatherMap API'],
    thumb: '/thumbs/weather.jpg',
    description: [
      'This weather application was made using the free weather map API. It may not be 100% accurate because it is a free API, but it works well enough.',
    ],
    links: [{ label: 'Launch weather app', href: '/weather.html' }],
  },
  {
    key: 'WEB-9',
    slug: 'calculator',
    title: 'Calculator',
    area: 'web',
    column: 'tools',
    kind: 'Browser tool',
    tech: ['React'],
    description: ['A small calculator that runs right here on the page.'],
    embed: 'calculator',
  },
  {
    key: 'GAME-7',
    slug: 'fowl-play',
    title: 'Fowl Play',
    area: 'game',
    column: 'games',
    kind: 'Browser game',
    tech: ['Godot', 'itch.io'],
    thumb: '/thumbs/fowl-play.jpg',
    description: [
      'I created this game in a couple of days to learn how Godot works. It is based on old Flash games from the 2010s.',
    ],
    links: [{ label: 'Play on itch.io', href: 'https://jonjoebaggins.itch.io/fowl-play' }],
  },
  {
    key: 'GAME-1',
    slug: 'ecto-blob',
    title: 'Ecto Blob',
    area: 'game',
    column: 'games',
    kind: 'Browser game',
    tech: ['PixiJS', 'Vite', 'Vercel'],
    thumb: '/thumbs/ecto-blob.jpg',
    description: [
      "I made this game in a few days out of boredom using PixiJS and Vite, and then deployed it using Vercel. I'm going to be making more small scoped games like this so that I can get more experience actually finishing projects, instead of starting projects that have way too big of a scope, never to finish them.",
    ],
    links: [{ label: 'Play Ecto Blob', href: 'https://ecto-blob-2jg9.vercel.app/' }],
  },
  {
    key: 'GAME-2',
    slug: 'smoke-jumpers',
    title: 'Smoke Jumpers',
    area: 'game',
    column: 'games',
    kind: 'Browser game',
    tech: ['itch.io'],
    thumb: '/thumbs/smoke-jumpers.jpg',
    description: [
      'This is a game I made during a week break from school. It was an exercise in fully creating and releasing a game from start to finish, and because it was done all within a one week time frame, I made sure to keep the scope small. In Smoke Jumpers you are a wildland firefighter from the 1940s and you have to use the spacebar to dodge the fireballs for as long as possible!',
    ],
    links: [
      { label: 'Play on itch.io', href: 'https://jonjoebaggins.itch.io/smokejumpersbrowser' },
    ],
  },
  {
    key: 'GAME-3',
    slug: 'unreal-landscape',
    title: 'Unreal Landscape',
    area: 'game',
    column: 'games',
    kind: 'Environment art',
    tech: ['Unreal Engine 4.27'],
    thumb: '/thumbs/unreal-landscape.jpg',
    description: [
      'I made this landscape and water material in Unreal Engine 4.27 back in my first semester of college at Southern New Hampshire University.',
    ],
    images: [
      { src: '/Images/UnrealLandscape.png', alt: 'Unreal landscape, first view' },
      { src: '/Images/UnrealLandscape1.png', alt: 'Unreal landscape, second view' },
      { src: '/Images/UnrealLandscape2.png', alt: 'Unreal landscape, third view' },
      { src: '/Images/UnrealLandscape3.png', alt: 'Unreal landscape, fourth view' },
    ],
  },
  {
    key: 'GAME-4',
    slug: 'sword',
    title: '3D Sword Model',
    area: 'game',
    column: 'games',
    kind: '3D model',
    tech: ['3DS Max', 'Unreal Engine 5'],
    thumb: '/thumbs/sword.jpg',
    description: [
      'This is a 3D model of a sword that I made for a class a couple years ago, and refined and polished for my game capstone course. I used 3DS Max to create the 3D model, and one of the images is showing the model in Unreal Engine 5. This is meant to highlight my skills as a 3D artist.',
    ],
    images: [
      { src: '/Images/SwordUE.png', alt: 'The sword in Unreal Engine 5' },
      { src: '/Images/SwordR.png', alt: 'Render of the sword model' },
    ],
    reflection: [
      'When I reflect on this 3D model, I remember it taking a huge amount of time, and many different iterations to get it right, compared to how easy it was to texture it and import it into Unreal Engine. It just goes to show how difficult 3D art is. Kudos to you artists out there.',
    ],
  },
  {
    key: 'GAME-5',
    slug: 'doom-zombies',
    title: 'Doom Zombies',
    area: 'game',
    column: 'games',
    kind: 'Game prototype',
    tech: ['Unreal Engine', 'C++', 'Blueprints'],
    thumb: '/thumbs/doom-zombies.jpg',
    description: [
      'This is a small game prototype I made for one of my classes in Unreal Engine using C++, Blueprints and some assets. I refined and polished it a bit for my game capstone course by adding a health pickup to the game.',
    ],
    video: '/Images/DZrefined.mp4',
    reflection: [
      'Upon reflection, I accomplished some of the things in this game in regards to combat in very sloppy and naive ways. It would be a ton of work now to fix it, and would honestly benefit more from a completely fresh restart. Moving on with some new projects will probably be a better idea for me. No use working too hard on something that is lacking a fun game feel or uniqueness to begin with. This is the importance of making a lot of small prototypes to find out what is fun before diving too deep.',
    ],
  },
  {
    key: 'GAME-6',
    slug: 'drunken-wizard',
    title: 'Drunken Wizard',
    area: 'game',
    column: 'games',
    kind: 'Game prototype',
    tech: ['Unity'],
    thumb: '/thumbs/drunken-wizard.jpg',
    description: [
      'This is a small game I created when first learning Unity. It is full of bugs and learning opportunities. The name "Drunken Wizard" came about because when I first made the game I had a bug where the projectiles would shoot in wild directions, not in the direction of the mouse. I couldn\'t figure out the cause of this bug, so I just named the game after it. This is a more polished version in which I fixed that bug. Of course when I fixed that bug, more bugs rose from the woodworks and I had to squash them too. Either way, it is a great example of just doing something to learn.',
    ],
    video: '/Images/Wizard.mp4',
    reflection: [
      "There is a lot to reflect on when looking back at this project. At the time, I was heavily relying on ChatGPT as a learning tool, and the main thing I learned is that ChatGPT is an ok starting place sometimes, for small scripts, but it tends to write very messy and difficult to scale code. I've learned now how to problem solve better on my own without relying on this tool and I find I'm writing much better and cleaner code, but I don't know if I would have learned this lesson without doing it the hard way.",
    ],
  },
];

export const areas = {
  web: { title: 'Web development', path: '/web-projects' },
  game: { title: 'Game development', path: '/game-projects' },
};

export const contact = {
  email: 'jonathan.savastano1246@gmail.com',
  phone: '(801) 503-1246',
  phoneHref: 'tel:+18015031246',
  github: 'https://github.com/JonathanSavastano',
  linkedin: 'https://www.linkedin.com/in/jonathan-savastano-8a79b32a7',
};

export const projectPath = (project) => `${areas[project.area].path}/${project.slug}`;
export const isExternal = (href) => /^https?:/.test(href);
