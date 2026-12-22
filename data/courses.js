export const formats = [
  {
    slug: "personal-mentoring",
    short: "One-on-one sessions at your doorstep, at your own pace.",
    name: "Personal Mentoring",
    tagline: "Learn One-on-One with an Expert",
    description:
      "Enjoy a completely personalized learning experience at your doorstep with dedicated instructor attention. Ideal for students who want customized guidance, faster progress, and flexible scheduling.",
    ctaLabel: "Enquire Now",
    image: "/images/formats/personal-mentoring.svg",
  },
  {
    slug: "community-learning",
    short: "For societies, schools, clubs or friends who want to learn together.",
    name: "Community Learning",
    tagline: "Learn Together. Grow Together.",
    description:
      "Perfect for apartment societies, schools, clubs, or groups of friends who enjoy learning in a collaborative environment.",
    ctaLabel: "Enquire Now",
    image: "/images/formats/community-learning.svg",
  },
  {
    slug: "academy-classroom",
    short: "Classes at our academy, with its robotics lab, mentors and equipment.",
    name: "Academy Classroom",
    tagline: "Learn at Exabyte Academy",
    description:
      "Experience structured classroom learning with access to our robotics lab, experienced mentors, modern equipment, and an engaging learning environment.",
    ctaLabel: "Enquire Now",
    image: "/images/formats/academy-classroom.svg",
  },
];

export const courses = [
  {
    slug: "robotics",
    name: "Robotics",
    emoji: "🤖",
    description: "Electronics, Arduino, sensors, motors, AI basics, building real robots",
    longDescription:
      "Students develop a real understanding of electronic components and how robots actually function, with a first look at how AI works with robotics, building the skills and knowledge to design and build working prototypes of their own.",
    icon: "robotics",
    image: {
      src: "/images/class-robotics.jpg",
      alt: "A child building a four-wheeled robot car with colourful wiring and a sensor",
    },
    isOnline: false,
    syllabusPage: {
      intro:
        "A step-by-step path from the first circuit to a working robot. Every stage is hands-on, and each one builds on the last.",
      steps: [
        {
          title: "Electricity and electronics",
          text: "Start from the ground up: what electricity is and how electronic components work, from classic parts to modern ones, examined up close.",
          chips: ["Circuits", "Components"],
          learn: [
            "What electricity is, and how current flows around a circuit",
            "How batteries, switches, bulbs and LEDs work together",
            "Electronic components, old and new, passed around and examined up close",
            "What each component does, and how to recognise and choose the right one",
          ],
          outcome: "Explain how a simple circuit works and name the parts it is made of.",
        },
        {
          title: "Hands-on workshop skills",
          text: "Learn practical skills with real tools and build working circuits, the way makers do.",
          chips: ["Tools", "Circuit building"],
          learn: [
            "Safe use of real workshop tools, including soldering and drilling",
            "Building circuits on a board and testing that they work",
            "Reading a simple circuit diagram and turning it into a real build",
            "Making a working torch from scratch, from parts to finished product",
          ],
          outcome: "Build and test a working circuit with their own hands.",
        },
        {
          title: "Programming and microcontrollers",
          text: "Meet Arduino and microcontroller boards, write first programs, and see how devices connect to the internet.",
          chips: ["Arduino", "Microcontrollers", "Connectivity"],
          learn: [
            "What a microcontroller board is and what it can control",
            "Writing first Arduino programs, step by step",
            "Reading sensors and switching things on and off from code",
            "How devices connect to the internet",
          ],
          outcome: "Write and upload a program that makes a board respond to the world.",
        },
        {
          title: "Motion and mechanics",
          text: "Discover how wheels, motors, magnets, sensors and a chassis come together to make machines move and sense the world.",
          chips: ["Motors", "Sensors", "Mechanics"],
          learn: [
            "How wheels, gears and a chassis turn a motor's spin into movement",
            "How motors are driven and controlled",
            "Magnetism and how it is used in machines",
            "How sensors let a machine notice what is around it",
          ],
          outcome: "Put together a moving machine and explain why it moves the way it does.",
        },
        {
          title: "AI basics for robots",
          text: "Get a first look at how AI works with robotics: the different types of robots, where they are used today, and where the field is heading.",
          chips: ["AI basics", "Types of robots", "Future of robotics"],
          learn: [
            "The different types of robots and what each is built to do",
            "A short history of robotics, and where the field is heading",
            "Where robots and AI are used in the real world today",
            "How AI is added to robots, and what it lets them do",
          ],
          outcome: "Describe how AI and robots work together, with real examples.",
        },
        {
          title: "Capstone project",
          text: "Bring everything together by building and programming a working robot of your own.",
          chips: ["Design", "Build", "Program"],
          learn: [
            "Planning a robot car, from idea to design",
            "Assembling the chassis, motors, wiring and electronics",
            "Programming it to run, steer and respond",
            "Testing, fixing problems and improving the design",
          ],
          outcome: "Finish with a programmed robot car they built themselves.",
        },
      ],
      footnote:
        "Along the way, students pick up STEM concepts that help in school and beyond.",
    },
    offerings: {
      "personal-mentoring": {
        status: "available",
        fee: 12000,
        feeUnit: "flat",
        duration: { hours: 24, weeks: 6 },
        bullets: [
          "Individual mentoring",
          "Hands-on practical sessions",
          "Build real robotics projects",
        ],
      },
      "community-learning": {
        status: "available",
        fee: 5000,
        feeUnit: "per-student",
        duration: { hours: 24, weeks: 6 },
        bullets: [
          "Small group learning",
          "Team-based projects",
          "Interactive classroom activities",
        ],
      },
      "academy-classroom": {
        status: "available",
        fee: 8000,
        feeUnit: "flat",
        duration: { hours: 24, weeks: 6 },
        bullets: [
          "Hands-on robotics lab",
          "Practical experiments",
          "Guided project work",
        ],
      },
    },
  },
  {
    slug: "technical-writing",
    name: "Technical Writing",
    emoji: "📝",
    description: "Documentation, style guides, technical communication",
    longDescription:
      "Students build a knack for writing clearly about any domain, however unfamiliar — identifying what matters, structuring real documentation, and mastering industry style guides — and leave with a portfolio of published work.",
    icon: "writing",
    image: {
      src: "/images/class-technical-writing.jpg",
      alt: "A laptop and a printed document on a desk",
    },
    isOnline: true,
    syllabusPage: {
      intro:
        "A clear path from the basics of good technical writing to a portfolio of real work, delivered online.",
      steps: [
        {
          title: "Clear technical communication",
          text: "Learn the principles that make technical writing clear, accurate and easy to follow.",
          chips: ["Clarity", "Structure"],
        },
        {
          title: "Style guides and standards",
          text: "Work with industry style guides and documentation standards.",
          chips: ["Style guides", "Standards"],
        },
        {
          title: "Real-world documentation",
          text: "Write real documentation for real subjects, however unfamiliar.",
          chips: ["Documentation", "Practice"],
        },
        {
          title: "Portfolio development",
          text: "Finish with a portfolio of work to show.",
          chips: ["Portfolio"],
        },
      ],
    },
    offerings: {
      "personal-mentoring": {
        status: "available",
        fee: 15000,
        feeUnit: "flat",
        duration: { hours: 25, weeks: 5 },
        bullets: [
          "Live online instructor-led sessions",
          "Real documentation assignments",
          "Portfolio development",
        ],
      },
      "community-learning": {
        status: "unavailable",
        message: "Currently available only as Personal Mentoring",
      },
      "academy-classroom": {
        status: "unavailable",
        message: "Currently available only as Personal Mentoring",
      },
    },
  },
];
