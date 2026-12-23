/**
 * Marririzi — Application of ICT (1st Semester, UMT / HEC Syllabus)
 * Objective Question Bank (66 Verified Questions: MCQs & True/False)
 *
 * Units aligned with HEC UGE Policy V 1.1 / UMT 3(2+1) Course Outline:
 * 1. ICT & Computer Fundamentals
 * 2. MS Office & Productivity Tools
 * 3. Networks, Internet & Number Systems
 * 4. ICT in Education & Digital Platforms
 * 5. Cybersecurity, Privacy & Ethics
 * 6. Databases (MS Access) & Web Basics
 */

const ICT_UNITS = [
  {
    id: 'fundamentals',
    code: 'Unit 01',
    name: 'ICT & Computer Fundamentals',
    shortName: 'Fundamentals',
    topics: 'Data vs. Information, Hardware & Software, CPU, Memory (RAM/ROM/Cache), Storage, I/O Devices, Emerging Technologies (AI, IoT, Cloud).'
  },
  {
    id: 'productivity',
    code: 'Unit 02',
    name: 'MS Office & Productivity Tools',
    shortName: 'MS Office',
    topics: 'MS Word (Mail Merge, TOC, Shortcuts), MS Excel (Formulas, IF, COUNT, Cell Referencing), MS PowerPoint (Layouts, Slide Master), Google Workspace & Cloud Drive.'
  },
  {
    id: 'networks',
    code: 'Unit 03',
    name: 'Networks, Internet & Number Systems',
    shortName: 'Networks & Binary',
    topics: 'PAN/LAN/MAN/WAN, Topologies, Router/Switch/Modem, HTTP/HTTPS/DNS/TCP-IP, IPv4 vs IPv6, Binary/Decimal/Hex Conversions, Bits & Bytes.'
  },
  {
    id: 'education',
    code: 'Unit 04',
    name: 'ICT in Education & Digital Platforms',
    shortName: 'ICT & Platforms',
    topics: 'LMS, MOOCs (Coursera, edX, MIT OCW, VU), HEC Digital Library, Search Operators, Formal Email Etiquette (CC/BCC), E-Governance & E-Commerce.'
  },
  {
    id: 'security',
    code: 'Unit 05',
    name: 'Cybersecurity, Privacy & Ethics',
    shortName: 'Security & Ethics',
    topics: 'Malware (Virus, Worm, Trojan, Ransomware), Phishing, Social Engineering, 2FA, Firewalls, Encryption, Plagiarism, Copyright & Digital Citizenship.'
  },
  {
    id: 'databases',
    code: 'Unit 06',
    name: 'Databases (MS Access) & Web Basics',
    shortName: 'DB & Web Basics',
    topics: 'DBMS vs RDBMS, Tables, Records, Fields, Primary & Foreign Keys, Queries/Forms/Reports, HTML/CSS Roles, Client-Server Architecture & URLs.'
  }
];

const QUESTION_BANK = [
  // =========================================================================
  // UNIT 01: ICT & COMPUTER FUNDAMENTALS (12 Questions: 10 MCQ, 2 TF)
  // =========================================================================
  {
    id: 'u1-01',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'easy',
    question: 'What is the correct term for processed, organized, and meaningful data that supports decision-making?',
    options: ['Raw Facts', 'Information', 'Hardware', 'Metadata'],
    answer: 1,
    explanation: 'Raw, unorganized facts are called data. When data is processed and structured into a meaningful context, it becomes information.'
  },
  {
    id: 'u1-02',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which component of the CPU performs arithmetic calculations and logical comparisons?',
    options: ['Control Unit (CU)', 'Arithmetic Logic Unit (ALU)', 'Register File', 'System Bus'],
    answer: 1,
    explanation: 'The ALU (Arithmetic Logic Unit) executes mathematical operations (+, -, ×, ÷) and logical comparisons (AND, OR, >, <, =).'
  },
  {
    id: 'u1-03',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which of the following is volatile memory, meaning its contents are lost when the power is turned off?',
    options: ['ROM', 'SSD', 'RAM', 'USB Flash Drive'],
    answer: 2,
    explanation: 'RAM (Random Access Memory) is volatile primary memory used to hold active programs and data while the computer is powered on.'
  },
  {
    id: 'u1-04',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which memory sits directly between the CPU and main RAM to store frequently accessed instructions for faster processing?',
    options: ['Cache Memory', 'Virtual Memory', 'Optical Storage', 'Flash ROM'],
    answer: 0,
    explanation: 'Cache memory is ultra-fast SRAM located near or inside the CPU that dramatically reduces the time needed to access frequently used data.'
  },
  {
    id: 'u1-05',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Microsoft Windows 11, Linux, and macOS are examples of which category of software?',
    options: ['Application Software', 'System Software (Operating System)', 'Firmware', 'Utility Drivers Only'],
    answer: 1,
    explanation: 'Operating systems are system software that manage computer hardware resources and provide a platform for running application software.'
  },
  {
    id: 'u1-06',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which of the following devices functions as BOTH an input and an output device?',
    options: ['Optical Mouse', 'Laser Printer', 'Touchscreen Display', 'Microphone'],
    answer: 2,
    explanation: 'A touchscreen displays visual output while also accepting touch commands as input.'
  },
  {
    id: 'u1-07',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'medium',
    question: 'What does the acronym BIOS stand for in a computer system?',
    options: ['Basic Input Output System', 'Binary Integrated Operating Software', 'Bootable Internal Optical Storage', 'Base Instruction Output Service'],
    answer: 0,
    explanation: 'BIOS (Basic Input Output System) is firmware stored in ROM/flash that initializes hardware during startup and loads the operating system.'
  },
  {
    id: 'u1-08',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which technology connects everyday physical objects like smart watches, thermostats, and sensors to the internet to exchange data?',
    options: ['Blockchain', 'Internet of Things (IoT)', 'Optical Character Recognition', 'Virtual Reality'],
    answer: 1,
    explanation: 'IoT (Internet of Things) refers to a network of interconnected physical devices embedded with sensors and software that share data online.'
  },
  {
    id: 'u1-09',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Compared to a traditional magnetic Hard Disk Drive (HDD), a Solid State Drive (SSD) is faster primarily because it:',
    options: ['Uses larger spinning platters', 'Has no moving mechanical parts and uses flash memory', 'Connects directly to the monitor', 'Stores data in RAM permanently'],
    answer: 1,
    explanation: 'SSDs use NAND flash memory chips with no moving parts, offering much faster read/write speeds, lower latency, and better shock resistance.'
  },
  {
    id: 'u1-10',
    unit: 'fundamentals',
    type: 'mcq',
    difficulty: 'hard',
    question: 'Which cloud computing service model provides ready-to-use software applications over the internet, such as Google Docs or Microsoft 365?',
    options: ['IaaS (Infrastructure as a Service)', 'PaaS (Platform as a Service)', 'SaaS (Software as a Service)', 'DaaS (Device as a Service)'],
    answer: 2,
    explanation: 'SaaS delivers complete, managed applications directly over a web browser or thin client without requiring local installation or server management.'
  },
  {
    id: 'u1-11',
    unit: 'fundamentals',
    type: 'tf',
    difficulty: 'easy',
    question: 'ROM (Read-Only Memory) loses all stored startup instructions as soon as a computer is shut down.',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. ROM is non-volatile memory, so its contents (like firmware/BIOS startup instructions) remain intact even without electrical power.'
  },
  {
    id: 'u1-12',
    unit: 'fundamentals',
    type: 'tf',
    difficulty: 'easy',
    question: 'In the Information Processing Cycle, the four core stages are Input, Processing, Output, and Storage.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. Computers accept input, process data in the CPU, deliver output, and store results for future use.'
  },

  // =========================================================================
  // UNIT 02: MS OFFICE & PRODUCTIVITY TOOLS (16 Questions: 14 MCQ, 2 TF)
  // =========================================================================
  {
    id: 'u2-01',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'easy',
    question: 'In Microsoft Word, which feature allows you to generate personalized letters or certificates for hundreds of recipients using a data list?',
    options: ['Track Changes', 'Mail Merge', 'WordArt', 'SmartArt'],
    answer: 1,
    explanation: 'Mail Merge combines a main template document with a data source (like an Excel sheet) to create customized copies for multiple recipients.'
  },
  {
    id: 'u2-02',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which keyboard shortcut inserts a manual Page Break directly inside a Microsoft Word document?',
    options: ['Ctrl + B', 'Ctrl + Enter', 'Shift + Space', 'Alt + P'],
    answer: 1,
    explanation: 'Pressing Ctrl + Enter inserts a hard page break, immediately starting subsequent content at the top of the next page.'
  },
  {
    id: 'u2-03',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Before creating an automatic Table of Contents (TOC) in MS Word, you must first apply what to your section titles?',
    options: ['Text Highlight Color', 'Built-in Heading Styles (Heading 1, Heading 2, etc.)', 'Word Watermarks', 'Page Borders'],
    answer: 1,
    explanation: 'MS Word builds an automatic Table of Contents by scanning paragraphs formatted with built-in Heading styles.'
  },
  {
    id: 'u2-04',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which MS Word feature displays faint text (such as "CONFIDENTIAL" or a Roll Number) behind the main text on every page?',
    options: ['Footnote', 'Watermark', 'Caption', 'Drop Cap'],
    answer: 1,
    explanation: 'A Watermark places translucent text or an image behind the document content, commonly used for drafts, ownership, or roll numbers.'
  },
  {
    id: 'u2-05',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which symbol must ALWAYS appear at the start of any formula in Microsoft Excel or Google Sheets?',
    options: ['#', '=', '@', '$'],
    answer: 1,
    explanation: 'Every spreadsheet formula begins with an equals sign (=) so Excel evaluates it as a calculation rather than plain text.'
  },
  {
    id: 'u2-06',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'easy',
    question: 'What is the output of the following Excel formula?',
    snippet: '=AVERAGE(10, 20, 30)',
    options: ['15', '20', '30', '60'],
    answer: 1,
    explanation: 'AVERAGE sums the values (10 + 20 + 30 = 60) and divides by the count (3), resulting in 20.'
  },
  {
    id: 'u2-07',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'medium',
    question: 'If cell B2 holds the value 68, what will this Excel formula return?',
    snippet: '=IF(B2>=50, "Pass", "Fail")',
    options: ['Fail', 'Pass', 'TRUE', '#VALUE!'],
    answer: 1,
    explanation: 'Since 68 is greater than or equal to 50, the condition evaluates to TRUE and returns the first branch: "Pass".'
  },
  {
    id: 'u2-08',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'medium',
    question: 'What does an absolute cell reference like $A$1 accomplish when you copy a formula to another row or column in Excel?',
    options: ['It hides the value in cell A1', 'It locks both the column and row so the reference does not change', 'It converts the value to US currency', 'It automatically sorts column A'],
    answer: 1,
    explanation: 'The dollar signs ($) lock column A and row 1. Unlike a relative reference (A1), $A$1 stays fixed when copied or autofilled.'
  },
  {
    id: 'u2-09',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which Excel function counts ONLY the cells containing numeric values within a specified range (ignoring text and blank cells)?',
    options: ['COUNT()', 'COUNTA()', 'COUNTBLANK()', 'SUM()'],
    answer: 0,
    explanation: 'COUNT() counts numeric entries only. COUNTA() counts all non-empty cells (including text), while COUNTBLANK() counts empty cells.'
  },
  {
    id: 'u2-10',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'hard',
    question: 'Which Excel tool automatically changes a cell’s background color or font style when its value meets a rule (e.g., marks below 50 highlighted in red)?',
    options: ['Data Validation', 'Conditional Formatting', 'Freeze Panes', 'Goal Seek'],
    answer: 1,
    explanation: 'Conditional Formatting dynamically styles cells based on rules or thresholds, making patterns and low/high scores easy to spot.'
  },
  {
    id: 'u2-11',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'easy',
    question: 'What is the intersection of a single row and a single column in a spreadsheet (such as C5) called?',
    options: ['Workbook', 'Cell', 'Field', 'Formula Bar'],
    answer: 1,
    explanation: 'A cell is the basic rectangular box where a column (letter) and a row (number) intersect, identified by its cell address like C5.'
  },
  {
    id: 'u2-12',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'easy',
    question: 'In Microsoft PowerPoint, which key starts the slide show from the VERY FIRST slide?',
    options: ['F2', 'F5', 'Ctrl + S', 'F12'],
    answer: 1,
    explanation: 'Pressing F5 launches the presentation from Slide 1. Shift + F5 starts the slide show from the currently selected slide.'
  },
  {
    id: 'u2-13',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'medium',
    question: 'What is the difference between a Slide Transition and an Animation in PowerPoint?',
    options: [
      'Transitions apply between slides; Animations apply to objects inside a slide',
      'Animations only affect audio; Transitions only affect images',
      'Transitions work only in Slide Sorter; Animations work only in Word',
      'There is no difference between them'
    ],
    answer: 0,
    explanation: 'A transition controls how the presentation moves from one slide to the next, while an animation adds movement effects to text, images, or shapes on a slide.'
  },
  {
    id: 'u2-14',
    unit: 'productivity',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which PowerPoint view lets you edit the global layout, background, logo, and fonts applied across all slides in one place?',
    options: ['Reading View', 'Slide Master', 'Outline View', 'Presenter Notes'],
    answer: 1,
    explanation: 'Slide Master controls the overall theme, fonts, placeholders, and repeating elements (like a university logo) consistently across your deck.'
  },
  {
    id: 'u2-15',
    unit: 'productivity',
    type: 'tf',
    difficulty: 'easy',
    question: 'The keyboard shortcut Ctrl + K inserts a hyperlink in Microsoft Word, Excel, and PowerPoint.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. Ctrl + K opens the Insert Hyperlink dialog across Microsoft Office apps and many web editors.'
  },
  {
    id: 'u2-16',
    unit: 'productivity',
    type: 'tf',
    difficulty: 'medium',
    question: 'In Google Workspace, Google Sheets is the cloud-based alternative to Microsoft PowerPoint.',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. Google Sheets is the spreadsheet alternative to Microsoft Excel. Google Slides is the alternative to Microsoft PowerPoint.'
  },

  // =========================================================================
  // UNIT 03: NETWORKS, INTERNET & NUMBER SYSTEMS (12 Questions: 10 MCQ, 2 TF)
  // =========================================================================
  {
    id: 'u3-01',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'easy',
    question: 'A computer network connecting PCs inside a single university computer lab or building is best classified as a:',
    options: ['PAN (Personal Area Network)', 'LAN (Local Area Network)', 'MAN (Metropolitan Area Network)', 'WAN (Wide Area Network)'],
    answer: 1,
    explanation: 'A LAN covers a limited geographic area such as a single room, lab, office, or campus building with high data transfer speeds.'
  },
  {
    id: 'u3-02',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'medium',
    question: 'In which network topology does every computer connect individually to a central switch or hub?',
    options: ['Bus Topology', 'Ring Topology', 'Star Topology', 'Line Topology'],
    answer: 2,
    explanation: 'In a Star topology, all nodes connect to a central switch/hub. If one cable fails, only that device is affected, making troubleshooting easier.'
  },
  {
    id: 'u3-03',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which network device connects different networks together (such as a home or campus LAN to the Internet) and chooses the best path for data packets?',
    options: ['Repeater', 'Router', 'Hub', 'Scanner'],
    answer: 1,
    explanation: 'A router operates at the network layer, forwarding packets between distinct networks using IP addresses and routing tables.'
  },
  {
    id: 'u3-04',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which protocol encrypts web traffic between a browser and a website to protect logins and payment details?',
    options: ['HTTP', 'HTTPS', 'FTP', 'Telnet'],
    answer: 1,
    explanation: 'HTTPS (Hypertext Transfer Protocol Secure) wraps HTTP traffic inside TLS/SSL encryption over default port 443.'
  },
  {
    id: 'u3-05',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'medium',
    question: 'What is the primary role of DNS (Domain Name System) on the Internet?',
    options: ['To block viruses inside email attachments', 'To translate human-readable domain names (like umt.edu.pk) into IP addresses', 'To compress video files for streaming', 'To assign physical MAC addresses to Wi-Fi cards'],
    answer: 1,
    explanation: 'DNS acts like the phonebook of the Internet, converting domain names into numeric IP addresses that computers use to locate servers.'
  },
  {
    id: 'u3-06',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'medium',
    question: 'How many bits are used in a standard IPv4 address versus an IPv6 address?',
    options: ['16 bits vs. 64 bits', '32 bits vs. 128 bits', '64 bits vs. 128 bits', '8 bits vs. 32 bits'],
    answer: 1,
    explanation: 'IPv4 uses 32-bit addresses (e.g., 192.168.1.1), while IPv6 expands to 128-bit addresses written in hexadecimal to avoid address exhaustion.'
  },
  {
    id: 'u3-07',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Under the classic binary computing convention (IEC/exam standard), 1 Kilobyte (KB) equals how many bytes?',
    options: ['100 bytes', '512 bytes', '1024 bytes', '2048 bytes'],
    answer: 2,
    explanation: 'Computers use base-2 powers: 2¹⁰ = 1024. Under classic ICT syllabus conventions, 1 KB = 1024 bytes (1000 bytes in strict SI decimal notation).'
  },
  {
    id: 'u3-08',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Convert the binary number below into its decimal (base-10) equivalent:',
    snippet: '10110₂  →  (?)₁₀',
    options: ['18', '20', '22', '26'],
    answer: 2,
    explanation: '1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 16 + 0 + 4 + 2 + 0 = 22.'
  },
  {
    id: 'u3-09',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'hard',
    question: 'What is the binary (base-2) representation of the decimal number 45?',
    snippet: '45₁₀  →  (?)₂',
    options: ['101100', '101101', '110101', '100111'],
    answer: 1,
    explanation: '32 + 8 + 4 + 1 = 45 → bits at positions 2⁵, 2³, 2², 2⁰ are 1 → 101101₂.'
  },
  {
    id: 'u3-10',
    unit: 'networks',
    type: 'mcq',
    difficulty: 'hard',
    question: 'Convert the hexadecimal number 1F into decimal (base-10):',
    snippet: '1F₁₆  →  (?)₁₀',
    options: ['25', '29', '31', '35'],
    answer: 2,
    explanation: 'In hexadecimal, F = 15. So (1 × 16¹) + (15 × 16⁰) = 16 + 15 = 31.'
  },
  {
    id: 'u3-11',
    unit: 'networks',
    type: 'tf',
    difficulty: 'easy',
    question: 'The Internet and the World Wide Web (WWW) refer to the exact same thing.',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. The Internet is the global physical network of interconnected computers, while the WWW is one service (websites/web pages) running on top of the Internet.'
  },
  {
    id: 'u3-12',
    unit: 'networks',
    type: 'tf',
    difficulty: 'easy',
    question: 'One single byte consists of 8 bits.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. A bit is a single binary digit (0 or 1), and 8 bits combine to form 1 byte (capable of representing 256 distinct values).'
  },

  // =========================================================================
  // UNIT 04: ICT IN EDUCATION & DIGITAL PLATFORMS (8 Questions: 6 MCQ, 2 TF)
  // =========================================================================
  {
    id: 'u4-01',
    unit: 'education',
    type: 'mcq',
    difficulty: 'easy',
    question: 'What does LMS stand for in modern university education?',
    options: ['Local Memory Storage', 'Learning Management System', 'Layered Mail Server', 'Logical Module Software'],
    answer: 1,
    explanation: 'An LMS (Learning Management System) like Moodle, Canvas, or a university portal hosts course slides, assignments, announcements, grades, and online quizzes.'
  },
  {
    id: 'u4-02',
    unit: 'education',
    type: 'mcq',
    difficulty: 'medium',
    question: 'In formal email etiquette, when sending a class announcement to 50 students whose email addresses should remain hidden from each other, which field should you use?',
    options: ['To', 'CC (Carbon Copy)', 'BCC (Blind Carbon Copy)', 'Subject'],
    answer: 2,
    explanation: 'BCC hides recipient email addresses from everyone else on the thread, protecting student privacy and preventing unwanted "Reply All" chains.'
  },
  {
    id: 'u4-03',
    unit: 'education',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which Google Search operator restricts results to PDF files only (useful for finding lecture notes and past papers)?',
    options: ['site:pdf', 'filetype:pdf', 'format:pdf', 'inurl:pdf'],
    answer: 1,
    explanation: 'Adding filetype:pdf to a search query tells search engines to return only downloadable PDF documents matching your keywords.'
  },
  {
    id: 'u4-04',
    unit: 'education',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which HEC Pakistan initiative provides university students and faculty with free access to thousands of peer-reviewed journals and e-books?',
    options: ['DigiSkills Portal', 'HEC National Digital Library', 'E-Rozgaar Scheme', 'NADRA Verisys'],
    answer: 1,
    explanation: 'The HEC Digital Library grants affiliated Pakistani universities free access to international research journals, databases, and academic e-books.'
  },
  {
    id: 'u4-05',
    unit: 'education',
    type: 'mcq',
    difficulty: 'easy',
    question: 'What does the acronym MOOC stand for (examples include Coursera, edX, and MIT OpenCourseWare)?',
    options: ['Multiple Office Online Computers', 'Massive Open Online Course', 'Managed Organization Of Classrooms', 'Mobile Object Oriented Curriculum'],
    answer: 1,
    explanation: 'MOOCs (Massive Open Online Courses) let large numbers of learners worldwide study university-level courses online.'
  },
  {
    id: 'u4-06',
    unit: 'education',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which category of ICT application describes buying books online from a website directly as an individual consumer?',
    options: ['B2B (Business-to-Business)', 'B2C (Business-to-Consumer)', 'G2G (Government-to-Government)', 'C2G (Citizen-to-Government)'],
    answer: 1,
    explanation: 'B2C e-commerce covers direct sales of goods or services from a business to an individual end-consumer.'
  },
  {
    id: 'u4-07',
    unit: 'education',
    type: 'tf',
    difficulty: 'easy',
    question: 'Typing an entire formal email to your professor in ALL CAPITAL LETTERS is considered good digital etiquette (netiquette).',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. In digital communication and netiquette, writing in all caps is interpreted as shouting and appears unprofessional.'
  },
  {
    id: 'u4-08',
    unit: 'education',
    type: 'tf',
    difficulty: 'easy',
    question: 'Putting a phrase inside quotation marks ("Information Technology") on Google searches for that exact phrase order.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. Quotation marks instruct search engines to match the exact sequence of words rather than returning separate occurrences.'
  },

  // =========================================================================
  // UNIT 05: CYBERSECURITY, PRIVACY & ETHICS (10 Questions: 8 MCQ, 2 TF)
  // =========================================================================
  {
    id: 'u5-01',
    unit: 'security',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which type of malware locks or encrypts a victim’s files and demands money in exchange for a decryption key?',
    options: ['Adware', 'Ransomware', 'Spyware', 'Cookie'],
    answer: 1,
    explanation: 'Ransomware denies access to a user’s files or system via encryption until a ransom is paid (though paying is discouraged; backups are the best defense).'
  },
  {
    id: 'u5-02',
    unit: 'security',
    type: 'mcq',
    difficulty: 'easy',
    question: 'What is "Phishing"?',
    options: [
      'Speeding up a slow processor by overclocking',
      'A social engineering attack using fake emails or websites to steal passwords and personal info',
      'Backing up files to an external drive automatically',
      'Testing a network speed with ping'
    ],
    answer: 1,
    explanation: 'Phishing tricks users into clicking malicious links or entering credentials on spoofed websites disguised as banks, universities, or known services.'
  },
  {
    id: 'u5-03',
    unit: 'security',
    type: 'mcq',
    difficulty: 'medium',
    question: 'How does a Computer Worm differ from a traditional Virus?',
    options: [
      'A worm can self-replicate and spread across networks without needing a host file or user click',
      'A worm only affects smartphones',
      'A virus cannot delete data',
      'A worm is installed intentionally by antivirus software'
    ],
    answer: 0,
    explanation: 'Unlike a virus that attaches to a host program and relies on human execution, a worm propagates autonomously across networks by exploiting vulnerabilities.'
  },
  {
    id: 'u5-04',
    unit: 'security',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which security practice combines something you KNOW (a password) with something you HAVE (a phone OTP) or ARE (a fingerprint)?',
    options: ['Two-Factor Authentication (2FA)', 'Disk Defragmentation', 'Open Wi-Fi Sharing', 'Incognito Browsing'],
    answer: 0,
    explanation: '2FA (Two-Factor / Multi-Factor Authentication) requires two independent verification factors, drastically reducing account takeover risk.'
  },
  {
    id: 'u5-05',
    unit: 'security',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Copying paragraphs from an online article and submitting them inside your university assignment without citing the source is called:',
    options: ['Encryption', 'Plagiarism', 'Netiquette', 'Open Source Licensing'],
    answer: 1,
    explanation: 'Plagiarism is presenting someone else’s words, ideas, or work as your own without proper attribution—a serious academic integrity violation.'
  },
  {
    id: 'u5-06',
    unit: 'security',
    type: 'mcq',
    difficulty: 'medium',
    question: 'What is the primary purpose of a Firewall in a network or operating system?',
    options: [
      'To cool down the laptop processor',
      'To monitor and filter incoming and outgoing network traffic based on security rules',
      'To automatically increase internet bandwidth',
      'To permanently remove duplicate photos'
    ],
    answer: 1,
    explanation: 'A firewall acts as a protective barrier between a trusted internal network/device and untrusted external networks by allowing or blocking traffic.'
  },
  {
    id: 'u5-07',
    unit: 'security',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which type of malware disguises itself as a legitimate, useful app (like a free game or cracked software) to trick users into installing it?',
    options: ['Trojan Horse', 'Firewall', 'Patch', 'Compiler'],
    answer: 0,
    explanation: 'Named after the Greek myth, a Trojan Horse masquerades as harmless software while concealing malicious code inside.'
  },
  {
    id: 'u5-08',
    unit: 'security',
    type: 'mcq',
    difficulty: 'hard',
    question: 'What does a "DDoS" (Distributed Denial of Service) attack attempt to do?',
    options: [
      'Guess a single user’s password using a dictionary',
      'Overwhelm a server or website with massive fake traffic from many computers so real users cannot access it',
      'Encrypt a local hard drive via USB',
      'Improve SEO rankings for a target site'
    ],
    answer: 1,
    explanation: 'A DDoS attack uses a network of compromised devices (a botnet) to flood a target service with requests, exhausting its resources.'
  },
  {
    id: 'u5-09',
    unit: 'security',
    type: 'tf',
    difficulty: 'easy',
    question: 'Using a single short password like "123456" across both your university email and banking app is safe as long as you clear your browser history.',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. Reusing weak passwords exposes every account at once if one service is breached. Use long, unique passwords and enable 2FA.'
  },
  {
    id: 'u5-10',
    unit: 'security',
    type: 'tf',
    difficulty: 'medium',
    question: 'A "Digital Footprint" is the trail of online data you leave behind through posts, searches, comments, and websites you visit.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. Both active activity (posts, emails) and passive data (IP addresses, cookies) form a lasting digital footprint.'
  },

  // =========================================================================
  // UNIT 06: DATABASES (MS ACCESS) & WEB BASICS (8 Questions: 6 MCQ, 2 TF)
  // =========================================================================
  {
    id: 'u6-01',
    unit: 'databases',
    type: 'mcq',
    difficulty: 'easy',
    question: 'In a relational database table (such as MS Access), which field uniquely identifies every individual record and CANNOT be left blank (NULL)?',
    options: ['Foreign Key', 'Primary Key', 'Caption', 'Query Field'],
    answer: 1,
    explanation: 'A Primary Key (e.g., Student Roll Number) enforces entity integrity by uniquely identifying each row with no duplicates and no NULL values.'
  },
  {
    id: 'u6-02',
    unit: 'databases',
    type: 'mcq',
    difficulty: 'easy',
    question: 'In a student table, one complete horizontal row containing a single student’s Roll No, Name, GPA, and Department is called a:',
    options: ['Field (Column)', 'Record (Tuple)', 'Report', 'Validation Rule'],
    answer: 1,
    explanation: 'A row is a Record (tuple) representing one entity, whereas a vertical column is a Field (attribute).'
  },
  {
    id: 'u6-03',
    unit: 'databases',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which MS Access object is specifically designed to ask questions of the database, filter rows, and retrieve matching records?',
    options: ['Query', 'Form', 'Report', 'Theme'],
    answer: 0,
    explanation: 'Queries retrieve, filter, sort, or calculate data from one or more tables. Forms handle interactive data entry; Reports format data for printing.'
  },
  {
    id: 'u6-04',
    unit: 'databases',
    type: 'mcq',
    difficulty: 'medium',
    question: 'Which key links a table to the Primary Key of another table to establish a relationship in an RDBMS?',
    options: ['Super Key Only', 'Foreign Key', 'Short Text Key', 'Index Key'],
    answer: 1,
    explanation: 'A Foreign Key stores values that reference the Primary Key in a related parent table, maintaining referential integrity.'
  },
  {
    id: 'u6-05',
    unit: 'databases',
    type: 'mcq',
    difficulty: 'easy',
    question: 'When building a website, what is the standard role of HTML compared to CSS?',
    options: [
      'HTML defines page structure/content; CSS controls visual styling and layout',
      'HTML handles database security; CSS connects Wi-Fi routers',
      'CSS defines headings and paragraphs; HTML controls server backups',
      'HTML and CSS are both operating systems'
    ],
    answer: 0,
    explanation: 'HTML provides semantic structure (headings, lists, forms, links), while CSS adds visual design (colors, spacing, fonts, responsive layouts).'
  },
  {
    id: 'u6-06',
    unit: 'databases',
    type: 'mcq',
    difficulty: 'easy',
    question: 'What does the acronym URL stand for?',
    options: ['Universal Routing Link', 'Uniform Resource Locator', 'Unified Register List', 'User Retrieval Line'],
    answer: 1,
    explanation: 'A URL (Uniform Resource Locator) specifies the exact web address and protocol used to locate a resource on the Internet.'
  },
  {
    id: 'u6-07',
    unit: 'databases',
    type: 'tf',
    difficulty: 'easy',
    question: 'In Microsoft Access, a Report is best used for typing and editing new student records one at a time.',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. A Form is designed for interactive data entry and editing, whereas a Report is formatted for viewing summaries and printing.'
  },
  {
    id: 'u6-08',
    unit: 'databases',
    type: 'tf',
    difficulty: 'easy',
    question: 'A web browser (like Chrome, Edge, or Firefox) acts as the client software that requests and renders web pages from a web server.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. In client-server architecture, the browser sends HTTP/HTTPS requests to a server and renders the HTML/CSS/JS response for the user.'
  }
];
