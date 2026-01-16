/**
 * QuizMaster Pro - Question Bank
 * Questions organized by category and difficulty
 */

const questionBank = {
    general: {
        easy: [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correctAnswer: 2
            },
            {
                question: "How many continents are there on Earth?",
                options: ["5", "6", "7", "8"],
                correctAnswer: 2
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
                correctAnswer: 2
            },
            {
                question: "What color do you get when you mix red and white?",
                options: ["Orange", "Pink", "Purple", "Peach"],
                correctAnswer: 1
            },
            {
                question: "How many days are there in a week?",
                options: ["5", "6", "7", "8"],
                correctAnswer: 2
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correctAnswer: 1
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correctAnswer: 1
            },
            {
                question: "What is the freezing point of water in Celsius?",
                options: ["-10°C", "0°C", "10°C", "32°C"],
                correctAnswer: 1
            },
            {
                question: "How many legs does a spider have?",
                options: ["6", "8", "10", "12"],
                correctAnswer: 1
            },
            {
                question: "What is the currency of Japan?",
                options: ["Yuan", "Won", "Yen", "Ringgit"],
                correctAnswer: 2
            }
        ],
        medium: [
            {
                question: "Which country has the most natural lakes?",
                options: ["United States", "Canada", "Russia", "Brazil"],
                correctAnswer: 1
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: ["Gold", "Iron", "Diamond", "Platinum"],
                correctAnswer: 2
            },
            {
                question: "In which year did World War II end?",
                options: ["1943", "1944", "1945", "1946"],
                correctAnswer: 2
            },
            {
                question: "What is the smallest country in the world?",
                options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
                correctAnswer: 2
            },
            {
                question: "Which element has the chemical symbol 'Au'?",
                options: ["Silver", "Gold", "Aluminum", "Copper"],
                correctAnswer: 1
            },
            {
                question: "What is the longest river in the world?",
                options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
                correctAnswer: 1
            },
            {
                question: "Which planet has the most moons?",
                options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                correctAnswer: 1
            },
            {
                question: "What year was the United Nations founded?",
                options: ["1942", "1945", "1948", "1950"],
                correctAnswer: 1
            },
            {
                question: "Which blood type is known as the universal donor?",
                options: ["A", "B", "AB", "O"],
                correctAnswer: 3
            },
            {
                question: "What is the main ingredient in traditional Japanese miso soup?",
                options: ["Tofu", "Fermented Soybean Paste", "Seaweed", "Rice"],
                correctAnswer: 1
            }
        ],
        hard: [
            {
                question: "What is the deepest point in the ocean?",
                options: ["Mariana Trench", "Tonga Trench", "Philippine Trench", "Puerto Rico Trench"],
                correctAnswer: 0
            },
            {
                question: "Which composer wrote 'The Four Seasons'?",
                options: ["Mozart", "Bach", "Vivaldi", "Beethoven"],
                correctAnswer: 2
            },
            {
                question: "What is the capital of Kazakhstan?",
                options: ["Almaty", "Astana", "Nur-Sultan", "Shymkent"],
                correctAnswer: 2
            },
            {
                question: "Which ancient wonder was located in Alexandria?",
                options: ["Colossus of Rhodes", "Lighthouse of Alexandria", "Hanging Gardens", "Temple of Artemis"],
                correctAnswer: 1
            },
            {
                question: "What is the speed of light in km/s (approximately)?",
                options: ["200,000 km/s", "250,000 km/s", "300,000 km/s", "350,000 km/s"],
                correctAnswer: 2
            },
            {
                question: "In which year was the first iPhone released?",
                options: ["2005", "2006", "2007", "2008"],
                correctAnswer: 2
            },
            {
                question: "What is the chemical formula for sulfuric acid?",
                options: ["H2SO4", "HNO3", "H3PO4", "HCl"],
                correctAnswer: 0
            },
            {
                question: "Which country was formerly known as Persia?",
                options: ["Iraq", "Iran", "Afghanistan", "Turkey"],
                correctAnswer: 1
            },
            {
                question: "What is the name of the longest bone in the human body?",
                options: ["Tibia", "Humerus", "Femur", "Fibula"],
                correctAnswer: 2
            },
            {
                question: "Which mathematician is credited with developing calculus alongside Newton?",
                options: ["Euler", "Leibniz", "Gauss", "Pascal"],
                correctAnswer: 1
            }
        ]
    },
    science: {
        easy: [
            {
                question: "What is the chemical symbol for water?",
                options: ["H2O", "CO2", "O2", "NaCl"],
                correctAnswer: 0
            },
            {
                question: "What gas do plants absorb from the atmosphere?",
                options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                correctAnswer: 2
            },
            {
                question: "What is the center of an atom called?",
                options: ["Electron", "Proton", "Nucleus", "Neutron"],
                correctAnswer: 2
            },
            {
                question: "What type of animal is a dolphin?",
                options: ["Fish", "Reptile", "Mammal", "Amphibian"],
                correctAnswer: 2
            },
            {
                question: "What planet is closest to the Sun?",
                options: ["Venus", "Earth", "Mars", "Mercury"],
                correctAnswer: 3
            },
            {
                question: "What is the boiling point of water at sea level?",
                options: ["90°C", "100°C", "110°C", "120°C"],
                correctAnswer: 1
            },
            {
                question: "How many bones are in the adult human body?",
                options: ["186", "206", "226", "246"],
                correctAnswer: 1
            },
            {
                question: "What is the largest organ in the human body?",
                options: ["Heart", "Liver", "Skin", "Lungs"],
                correctAnswer: 2
            },
            {
                question: "What force keeps us on the ground?",
                options: ["Magnetism", "Friction", "Gravity", "Tension"],
                correctAnswer: 2
            },
            {
                question: "What is the process by which plants make their own food?",
                options: ["Respiration", "Digestion", "Photosynthesis", "Fermentation"],
                correctAnswer: 2
            }
        ],
        medium: [
            {
                question: "What is the powerhouse of the cell?",
                options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"],
                correctAnswer: 2
            },
            {
                question: "What is the atomic number of Carbon?",
                options: ["4", "6", "8", "12"],
                correctAnswer: 1
            },
            {
                question: "Which vitamin is produced when human skin is exposed to sunlight?",
                options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
                correctAnswer: 3
            },
            {
                question: "What is the most abundant gas in Earth's atmosphere?",
                options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                correctAnswer: 2
            },
            {
                question: "What type of rock is formed from cooled lava?",
                options: ["Sedimentary", "Metamorphic", "Igneous", "Limestone"],
                correctAnswer: 2
            },
            {
                question: "What is the pH of pure water?",
                options: ["5", "7", "9", "14"],
                correctAnswer: 1
            },
            {
                question: "Which planet is known for its Great Red Spot?",
                options: ["Mars", "Jupiter", "Saturn", "Neptune"],
                correctAnswer: 1
            },
            {
                question: "What is the unit of electrical resistance?",
                options: ["Volt", "Ampere", "Ohm", "Watt"],
                correctAnswer: 2
            },
            {
                question: "How many chromosomes do humans have?",
                options: ["23", "46", "48", "52"],
                correctAnswer: 1
            },
            {
                question: "What is the chemical symbol for sodium?",
                options: ["S", "So", "Na", "Sd"],
                correctAnswer: 2
            }
        ],
        hard: [
            {
                question: "What is the Schwarzschild radius?",
                options: ["Radius of a neutron star", "Event horizon of a black hole", "Core radius of the Sun", "Orbit of Mercury"],
                correctAnswer: 1
            },
            {
                question: "What is the half-life of Carbon-14?",
                options: ["1,730 years", "5,730 years", "10,730 years", "57,300 years"],
                correctAnswer: 1
            },
            {
                question: "Which subatomic particle was discovered by James Chadwick?",
                options: ["Electron", "Proton", "Neutron", "Positron"],
                correctAnswer: 2
            },
            {
                question: "What is the Heisenberg Uncertainty Principle about?",
                options: ["Energy conservation", "Position and momentum measurement", "Wave-particle duality", "Quantum entanglement"],
                correctAnswer: 1
            },
            {
                question: "What is the strongest known material?",
                options: ["Diamond", "Graphene", "Carbon Nanotubes", "Kevlar"],
                correctAnswer: 1
            },
            {
                question: "Which enzyme is responsible for DNA replication?",
                options: ["Lipase", "Amylase", "DNA Polymerase", "Protease"],
                correctAnswer: 2
            },
            {
                question: "What is the escape velocity from Earth?",
                options: ["8.9 km/s", "11.2 km/s", "15.6 km/s", "25.0 km/s"],
                correctAnswer: 1
            },
            {
                question: "What causes the aurora borealis?",
                options: ["Meteor showers", "Solar wind particles", "Volcanic gases", "Cosmic radiation"],
                correctAnswer: 1
            },
            {
                question: "What is CRISPR used for?",
                options: ["Image processing", "Gene editing", "Data encryption", "Protein synthesis"],
                correctAnswer: 1
            },
            {
                question: "Which particle is the carrier of the electromagnetic force?",
                options: ["Gluon", "W Boson", "Photon", "Graviton"],
                correctAnswer: 2
            }
        ]
    },
    history: {
        easy: [
            {
                question: "Who was the first President of the United States?",
                options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
                correctAnswer: 2
            },
            {
                question: "In which year did Christopher Columbus reach the Americas?",
                options: ["1452", "1492", "1502", "1520"],
                correctAnswer: 1
            },
            {
                question: "What ancient civilization built the pyramids at Giza?",
                options: ["Romans", "Greeks", "Egyptians", "Persians"],
                correctAnswer: 2
            },
            {
                question: "Who wrote the famous play 'Romeo and Juliet'?",
                options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                correctAnswer: 1
            },
            {
                question: "Which country gifted the Statue of Liberty to the United States?",
                options: ["Britain", "Germany", "France", "Spain"],
                correctAnswer: 2
            },
            {
                question: "What was the name of the ship that brought the Pilgrims to America in 1620?",
                options: ["Santa Maria", "Mayflower", "Endeavour", "Beagle"],
                correctAnswer: 1
            },
            {
                question: "Who was known as the 'Maid of Orleans'?",
                options: ["Marie Antoinette", "Joan of Arc", "Catherine the Great", "Queen Victoria"],
                correctAnswer: 1
            },
            {
                question: "What wall divided East and West Berlin?",
                options: ["Great Wall", "Iron Curtain", "Berlin Wall", "Hadrian's Wall"],
                correctAnswer: 2
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Donatello"],
                correctAnswer: 2
            },
            {
                question: "In which year did World War I begin?",
                options: ["1912", "1914", "1916", "1918"],
                correctAnswer: 1
            }
        ],
        medium: [
            {
                question: "Who was the first Emperor of Rome?",
                options: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
                correctAnswer: 1
            },
            {
                question: "What treaty ended World War I?",
                options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Rome", "Treaty of Westphalia"],
                correctAnswer: 1
            },
            {
                question: "Which empire was ruled by Genghis Khan?",
                options: ["Ottoman Empire", "Roman Empire", "Mongol Empire", "Persian Empire"],
                correctAnswer: 2
            },
            {
                question: "In what year did the French Revolution begin?",
                options: ["1776", "1789", "1799", "1804"],
                correctAnswer: 1
            },
            {
                question: "Who discovered penicillin?",
                options: ["Louis Pasteur", "Alexander Fleming", "Joseph Lister", "Robert Koch"],
                correctAnswer: 1
            },
            {
                question: "Which civilization invented the concept of democracy?",
                options: ["Roman", "Egyptian", "Greek", "Persian"],
                correctAnswer: 2
            },
            {
                question: "What was the name of the first artificial satellite launched into space?",
                options: ["Apollo 1", "Sputnik 1", "Explorer 1", "Vostok 1"],
                correctAnswer: 1
            },
            {
                question: "Who was the British Prime Minister during most of World War II?",
                options: ["Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Anthony Eden"],
                correctAnswer: 1
            },
            {
                question: "What ancient trade route connected China to the Mediterranean?",
                options: ["Spice Route", "Silk Road", "Amber Road", "Tea Route"],
                correctAnswer: 1
            },
            {
                question: "In which year did India gain independence from Britain?",
                options: ["1945", "1947", "1949", "1950"],
                correctAnswer: 1
            }
        ],
        hard: [
            {
                question: "What year was the Magna Carta signed?",
                options: ["1066", "1215", "1415", "1485"],
                correctAnswer: 1
            },
            {
                question: "Who was the last Tsar of Russia?",
                options: ["Alexander III", "Nicholas II", "Peter the Great", "Ivan the Terrible"],
                correctAnswer: 1
            },
            {
                question: "What ancient city was destroyed by the eruption of Mount Vesuvius?",
                options: ["Rome", "Athens", "Pompeii", "Carthage"],
                correctAnswer: 2
            },
            {
                question: "Which battle is considered the turning point of the American Civil War?",
                options: ["Battle of Bull Run", "Battle of Gettysburg", "Battle of Antietam", "Battle of Vicksburg"],
                correctAnswer: 1
            },
            {
                question: "What was the Code of Hammurabi?",
                options: ["Military strategy", "Ancient law code", "Religious text", "Trade agreement"],
                correctAnswer: 1
            },
            {
                question: "Who led the Bolshevik Revolution in Russia?",
                options: ["Joseph Stalin", "Leon Trotsky", "Vladimir Lenin", "Karl Marx"],
                correctAnswer: 2
            },
            {
                question: "What was the main cause of the Hundred Years' War?",
                options: ["Religious differences", "Succession to the French throne", "Trade disputes", "Colonial expansion"],
                correctAnswer: 1
            },
            {
                question: "Which dynasty built the Great Wall of China as we know it today?",
                options: ["Han Dynasty", "Tang Dynasty", "Ming Dynasty", "Qing Dynasty"],
                correctAnswer: 2
            },
            {
                question: "What was the Byzantine Empire originally called?",
                options: ["Greek Empire", "Eastern Roman Empire", "Ottoman Empire", "Persian Empire"],
                correctAnswer: 1
            },
            {
                question: "Who was the first woman to win a Nobel Prize?",
                options: ["Mother Teresa", "Marie Curie", "Dorothy Hodgkin", "Irène Joliot-Curie"],
                correctAnswer: 1
            }
        ]
    },
    technology: {
        easy: [
            {
                question: "What does 'www' stand for in a website address?",
                options: ["World Wide Web", "World Web World", "Web World Wide", "Wide World Web"],
                correctAnswer: 0
            },
            {
                question: "What company created the iPhone?",
                options: ["Google", "Samsung", "Apple", "Microsoft"],
                correctAnswer: 2
            },
            {
                question: "What does CPU stand for?",
                options: ["Central Processing Unit", "Computer Personal Unit", "Central Personal Unit", "Computer Processing Unit"],
                correctAnswer: 0
            },
            {
                question: "What is the name of Google's mobile operating system?",
                options: ["iOS", "Windows", "Android", "Linux"],
                correctAnswer: 2
            },
            {
                question: "What does 'USB' stand for?",
                options: ["Universal Serial Bus", "United System Board", "Universal System Bus", "United Serial Board"],
                correctAnswer: 0
            },
            {
                question: "Which company created Windows?",
                options: ["Apple", "IBM", "Microsoft", "Google"],
                correctAnswer: 2
            },
            {
                question: "What is the most popular search engine in the world?",
                options: ["Bing", "Yahoo", "Google", "DuckDuckGo"],
                correctAnswer: 2
            },
            {
                question: "What does 'HTML' stand for?",
                options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Technical Machine Language", "Home Tool Markup Language"],
                correctAnswer: 0
            },
            {
                question: "What is the 'brain' of a computer?",
                options: ["RAM", "Hard Drive", "CPU", "Monitor"],
                correctAnswer: 2
            },
            {
                question: "What social media platform has a bird as its logo?",
                options: ["Facebook", "Instagram", "Twitter/X", "LinkedIn"],
                correctAnswer: 2
            }
        ],
        medium: [
            {
                question: "What programming language is known as the backbone of web development?",
                options: ["Python", "Java", "JavaScript", "C++"],
                correctAnswer: 2
            },
            {
                question: "What does 'RAM' stand for?",
                options: ["Random Access Memory", "Read Access Memory", "Random Available Memory", "Readable Access Module"],
                correctAnswer: 0
            },
            {
                question: "Who is considered the father of the World Wide Web?",
                options: ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Mark Zuckerberg"],
                correctAnswer: 2
            },
            {
                question: "What is the name of Tesla's CEO?",
                options: ["Jeff Bezos", "Elon Musk", "Tim Cook", "Sundar Pichai"],
                correctAnswer: 1
            },
            {
                question: "What does 'SSD' stand for?",
                options: ["Solid State Drive", "Super Speed Disk", "System Storage Device", "Solid Storage Disk"],
                correctAnswer: 0
            },
            {
                question: "Which company owns Instagram?",
                options: ["Google", "Twitter", "Meta", "Microsoft"],
                correctAnswer: 2
            },
            {
                question: "What is the name of the first high-level programming language?",
                options: ["COBOL", "FORTRAN", "BASIC", "C"],
                correctAnswer: 1
            },
            {
                question: "What technology is used to make phone calls over the internet?",
                options: ["HTTP", "VoIP", "FTP", "SMS"],
                correctAnswer: 1
            },
            {
                question: "What does 'IoT' stand for?",
                options: ["Internet of Things", "Integration of Technology", "Internal Operating Technology", "Internet of Technology"],
                correctAnswer: 0
            },
            {
                question: "Which programming language was created by Guido van Rossum?",
                options: ["Java", "Ruby", "Python", "PHP"],
                correctAnswer: 2
            }
        ],
        hard: [
            {
                question: "What is the time complexity of binary search?",
                options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
                correctAnswer: 2
            },
            {
                question: "What does 'HTTPS' stand for?",
                options: ["Hyper Text Transfer Protocol Secure", "High Tech Transfer Protocol System", "Hyper Terminal Transfer Protocol Secure", "High Transfer Text Protocol Secure"],
                correctAnswer: 0
            },
            {
                question: "Who founded SpaceX?",
                options: ["Jeff Bezos", "Richard Branson", "Elon Musk", "Larry Page"],
                correctAnswer: 2
            },
            {
                question: "What is the full form of 'API'?",
                options: ["Application Programming Interface", "Applied Protocol Integration", "Automated Programming Interface", "Application Protocol Integration"],
                correctAnswer: 0
            },
            {
                question: "Which company created the Java programming language?",
                options: ["Microsoft", "Sun Microsystems", "IBM", "Apple"],
                correctAnswer: 1
            },
            {
                question: "What is Docker primarily used for?",
                options: ["Version control", "Containerization", "Database management", "Network security"],
                correctAnswer: 1
            },
            {
                question: "What does 'SQL' stand for?",
                options: ["Structured Query Language", "Simple Query Language", "Standard Query Logic", "Systematic Query Language"],
                correctAnswer: 0
            },
            {
                question: "What is Kubernetes?",
                options: ["A programming language", "A container orchestration platform", "A database system", "A web framework"],
                correctAnswer: 1
            },
            {
                question: "What year was Bitcoin created?",
                options: ["2006", "2009", "2011", "2013"],
                correctAnswer: 1
            },
            {
                question: "What is the main purpose of a CDN?",
                options: ["Database backup", "Content delivery", "Code compilation", "Network security"],
                correctAnswer: 1
            }
        ]
    }
};

// Get time limit based on difficulty
function getTimeLimit(difficulty) {
    const timeLimits = {
        easy: 30,
        medium: 20,
        hard: 15
    };
    return timeLimits[difficulty] || 30;
}

// Get questions for a specific category and difficulty
function getQuestions(category, difficulty) {
    if (questionBank[category] && questionBank[category][difficulty]) {
        return questionBank[category][difficulty];
    }
    return [];
}

// Get category display name
function getCategoryDisplayName(category) {
    const names = {
        general: "General Knowledge",
        science: "Science",
        history: "History",
        technology: "Technology"
    };
    return names[category] || category;
}

// Get difficulty display name
function getDifficultyDisplayName(difficulty) {
    const names = {
        easy: "Easy",
        medium: "Medium",
        hard: "Hard"
    };
    return names[difficulty] || difficulty;
}
