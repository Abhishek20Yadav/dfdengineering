import {
  initFirebase,
  subscribeAuth,
  signInWithGoogle,
  signOutUser,
  loadOrCreateUserProfile,
  updateUserProfile,
  listUserResumes,
  saveUserResume,
  deleteUserResume,
  listUserProjects,
  saveUserProject,
  deleteUserProject,
  milestonesArrayToMap
} from '../services/api.js';

const paths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  route: '<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"/>',
  book: '<path d="M12 6c-3-3-7-3-10-2v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2zm0 0v15"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8l10-5zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  file: '<path d="M6 2h8l5 5v15H6zM14 2v6h5M9 12h7m-7 4h7"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="3"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
  network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4H5v4m7-4h7v4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/>'
};

function icon(n) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[n] || paths.spark) + '</svg>';
}

document.querySelectorAll('[data-icon]').forEach((e) => { e.innerHTML = icon(e.dataset.icon); });

const art = '<svg viewBox="0 0 420 290" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="screen" x2="1" y2="1"><stop stop-color="#777bf1"/><stop offset="1" stop-color="#424bb1"/></linearGradient><linearGradient id="shirt" x2="1" y2="1"><stop stop-color="#777bf1"/><stop offset="1" stop-color="#414eb1"/></linearGradient></defs><circle cx="231" cy="145" r="119" fill="#ffc7af"/><circle cx="231" cy="145" r="99" fill="none" stroke="#ffab88" stroke-width="1.5" stroke-dasharray="4 6"/><path d="M52 252h330" stroke="#a7452c" stroke-width="3" stroke-linecap="round"/><path d="m90 77 5 9 10 2-9 5-2 10-5-9-10-2 9-5z" fill="#e96b42"/><path d="m350 42 4 8 9 3-9 4-4 8-3-9-9-3 9-3z" fill="#6564ce"/><g transform="translate(56 112) rotate(-12)"><rect width="60" height="42" rx="8" fill="#fff6ed" stroke="#db805d" stroke-width="2"/><path d="m20 14-7 7 7 7m20-14 7 7-7 7m-7-17-5 21" fill="none" stroke="#6264ca" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(321 92) rotate(12)"><rect width="50" height="38" rx="8" fill="#fff6ed" stroke="#db805d" stroke-width="2"/><path d="m10 26 9-10 8 5 13-12" fill="none" stroke="#5860c5" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="9" r="3" fill="#5860c5"/></g><path d="M145 240c3-45 20-77 54-84l40-2c39 9 61 41 70 86z" fill="url(#shirt)" stroke="#343b84" stroke-width="2"/><path d="M200 154v-24l38-7 5 35c-9 19-32 22-43-4z" fill="#d7865e" stroke="#a45d43" stroke-width="2"/><path d="M182 85c-3 28 7 57 25 63 19 7 39-8 47-33l-4-39-44-17z" fill="#edaa7f" stroke="#a45d43" stroke-width="2"/><path d="M183 108c-9-9-15-27-8-43 5-13 16-19 27-20 15-19 43-14 53 2 18 5 22 23 14 39-4 9-11 18-18 23l-5-26c-13 6-34 4-47-7-3 15-8 25-16 32z" fill="#252640"/><path d="M248 109c12-10 18 2 9 13l-8 4" fill="#edaa7f" stroke="#a45d43" stroke-width="2"/><path d="M195 106h9m14-3h9" stroke="#523b3b" stroke-width="2.5" stroke-linecap="round"/><path d="M207 126q7 5 14-1" fill="none" stroke="#a45d43" stroke-width="2" stroke-linecap="round"/><path d="M175 191q-12 17-17 44m107-47q14 22 19 44" fill="none" stroke="#343b84" stroke-width="2"/><path d="m115 180 114 3 17 62H135z" fill="url(#screen)" stroke="#353a83" stroke-width="2.5" stroke-linejoin="round"/><path d="m135 245 112 0 27 5-2 3H131z" fill="#39418a" stroke="#353a83" stroke-width="2"/><circle cx="181" cy="214" r="8" fill="#c4c8ff"/><path d="m179 211-3 3 3 3m4-6 3 3-3 3" fill="none" stroke="#525ac1" stroke-width="1.4"/></svg>';

const years = [
  ['Build foundations', 'Start early with coding basics.'],
  ['Grow your skills', 'Practice DSA and build projects.'],
  ['Prepare for roles', 'Strengthen projects and interview skills.'],
  ['Apply with confidence', 'Revise, interview and apply.']
];

const skills = [
  ['DSA Lab', 'Beginner-friendly guide, 3 DSA sheets, 4 practice platforms, and daily tracker.', 'code', 'dsa', '01 · Main focus', 'data-go="dsa"', 'Open DSA Lab →', 0],
  ['Project Lab', 'Build real working apps, deploy them live, and export proof to your resume.', 'layers', 'proj', '02 · Main focus', 'data-go="projects"', 'Open Project Lab →', 2],
  ['Core Subjects', 'Revise SQL & DBMS, OOP, Operating Systems, and Computer Networks.', 'database', 'core', '03 · Interview core', 'data-go="subjects"', 'Open Core Subjects →', 1]
];

const subjects = [
  {
    id: 'dbms',
    title: 'DBMS & SQL',
    subtitle: 'Database & Queries',
    iconName: 'database',
    tone: 1,
    cls: 'dbms',
    desc: 'Relational design, ACID, normalization, indexing, joins, and window functions.',
    resources: [
      ['SQLBolt', 'https://sqlbolt.com/'],
      ['LeetCode SQL 50', 'https://leetcode.com/studyplan/top-sql-50/'],
      ['DataLemur', 'https://datalemur.com/questions'],
      ['PostgreSQL Tutorial', 'https://www.postgresql.org/docs/current/tutorial.html']
    ],
    questions: [
      ['What are ACID properties in DBMS?', 'Must know', 'Atomicity (all or nothing), Consistency (valid DB state before & after), Isolation (concurrent transactions don’t interfere), and Durability (committed data survives crashes).'],
      ['Explain Normalization (1NF, 2NF, 3NF, BCNF).', 'Must know', 'Reduces redundancy and anomalies. 1NF: atomic values. 2NF: no partial dependency on composite key. 3NF: no transitive dependency. BCNF: every determinant must be a candidate key.'],
      ['Primary Key vs Unique Key vs Foreign Key?', 'High freq', 'Primary key uniquely identifies rows and cannot be NULL (one per table). Unique key allows NULL and multiple per table. Foreign key references another table’s key for referential integrity.'],
      ['DELETE vs TRUNCATE vs DROP?', 'Must know', 'DELETE removes specific rows (DML, supports WHERE, can rollback). TRUNCATE wipes all rows fast (DDL, resets identity). DROP deletes the entire table schema and data.'],
      ['WHERE vs HAVING & SQL execution order?', 'High freq', 'WHERE filters rows before grouping; HAVING filters groups after GROUP BY. Execution order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.'],
      ['INNER vs LEFT vs RIGHT vs SELF JOIN?', 'Must know', 'INNER keeps matching rows only. LEFT keeps all left rows + matches (NULL otherwise). RIGHT does the opposite. SELF JOIN joins a table to itself (e.g., employee–manager pairs).'],
      ['How do you find the 2nd highest salary?', 'Must know', 'Use SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp); or DENSE_RANK() OVER (ORDER BY salary DESC) and filter rank = 2 (handles ties safely).'],
      ['What is Indexing? Clustered vs Non-Clustered?', 'High freq', 'Indexes (usually B-Trees) speed up SELECT reads at the cost of slower writes and extra storage. Clustered sorts actual table data (1 per table); non-clustered stores pointers.'],
      ['RANK() vs DENSE_RANK() vs ROW_NUMBER()?', 'High freq', 'For ties (e.g., 100, 100, 90): ROW_NUMBER gives 1, 2, 3. RANK gives 1, 1, 3 (skips). DENSE_RANK gives 1, 1, 2 (no gaps).'],
      ['What are Dirty Read, Non-Repeatable & Phantom Read?', 'Tricky', 'Dirty read: reading uncommitted data. Non-repeatable: same row changes between reads. Phantom: new rows appear in a repeated range query. Solved via isolation levels.']
    ]
  },
  {
    id: 'oop',
    title: 'OOP',
    subtitle: 'Object-Oriented Design',
    iconName: 'code',
    tone: 0,
    cls: 'oop',
    desc: 'Four pillars, polymorphism, interfaces, memory copying, and SOLID basics.',
    resources: [
      ['Oracle Java OOP', 'https://docs.oracle.com/javase/tutorial/java/concepts/'],
      ['Python Classes', 'https://docs.python.org/3/tutorial/classes.html'],
      ['Refactoring.Guru', 'https://refactoring.guru/design-patterns'],
      ['GeeksforGeeks OOP', 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/']
    ],
    questions: [
      ['Explain the 4 pillars of OOP.', 'Must know', 'Encapsulation (bundling data + methods with access control), Abstraction (hiding internals, showing essentials), Inheritance (reusing parent behavior), and Polymorphism (one interface, many forms).'],
      ['Overloading vs Overriding?', 'Must know', 'Overloading (compile-time): same method name, different parameters in same class. Overriding (runtime): child class redefines parent method with the same signature.'],
      ['Abstract Class vs Interface?', 'High freq', 'Abstract classes share common state/code (is-a, single inheritance in Java). Interfaces define a capability contract (can-do, multiple implementations allowed).'],
      ['Encapsulation vs Abstraction?', 'High freq', 'Encapsulation hides data using private fields + getters/setters. Abstraction hides implementation complexity (e.g., driving a car without knowing engine internals).'],
      ['What is a Constructor & Copy Constructor?', 'High freq', 'A constructor initializes an object automatically on creation (no return type). A copy constructor creates a new object as a copy of an existing object of the same class.'],
      ['Shallow Copy vs Deep Copy?', 'Tricky', 'Shallow copy duplicates references to nested objects (changes reflect in both). Deep copy recursively clones nested objects so both copies are fully independent.'],
      ['What is the Diamond Problem?', 'High freq', 'Ambiguity in multiple inheritance when two parent classes inherit from the same grandparent and a child inherits both. Solved using virtual inheritance (C++) or interfaces (Java).'],
      ['Composition vs Inheritance?', 'High freq', 'Inheritance models “is-a” (tight coupling). Composition models “has-a” by holding references to helper objects — preferred for flexibility and easier testing.'],
      ['What are Virtual Functions & VTable?', 'Tricky', 'Virtual functions enable runtime polymorphism via dynamic dispatch. The compiler uses a hidden pointer (vptr) pointing to a class’s virtual table (vtable) of function addresses.'],
      ['Briefly explain SOLID principles.', 'High freq', 'Single Responsibility, Open/Closed (extend without modifying), Liskov Substitution, Interface Segregation (small focused interfaces), and Dependency Inversion (depend on abstractions).']
    ]
  },
  {
    id: 'os',
    title: 'Operating Systems',
    subtitle: 'Processes & Memory',
    iconName: 'cpu',
    tone: 2,
    cls: 'os',
    desc: 'Processes vs threads, deadlocks, scheduling, paging, and synchronization.',
    resources: [
      ['OSTEP Book (Free)', 'https://pages.cs.umass.edu/~remzi/OSTEP/'],
      ['GeeksforGeeks OS', 'https://www.geeksforgeeks.org/operating-systems/'],
      ['Striver OS Notes', 'https://takeuforward.org/operating-system/most-asked-operating-system-interview-questions/']
    ],
    questions: [
      ['Process vs Thread?', 'Must know', 'A process is an independent program in execution with its own memory space (heavyweight). Threads share a process’s memory/resources and only have their own stack & registers (lightweight).'],
      ['What is Deadlock & its 4 conditions?', 'Must know', 'Processes wait forever for each other’s resources. Requires all 4 Coffman conditions: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'],
      ['Common CPU Scheduling algorithms?', 'High freq', 'FCFS (simple, convoy effect), SJF (optimal avg wait, starvation risk), Round Robin (fair time quantum for multitasking), and Priority Scheduling (aging prevents starvation).'],
      ['Paging vs Segmentation?', 'High freq', 'Paging divides memory into fixed-size pages/frames (no external fragmentation). Segmentation divides memory into variable-sized logical units (code, stack, heap).'],
      ['What is Virtual Memory & Page Fault?', 'Must know', 'Virtual memory lets programs use more RAM than physically available via disk swap space. A page fault occurs when an accessed page isn’t in RAM and must be loaded from disk.'],
      ['Page Replacement algorithms?', 'High freq', 'FIFO (oldest page out, Belady’s anomaly), LRU (least recently used — best practical choice), and Optimal (furthest future use — theoretical benchmark).'],
      ['What is Thrashing?', 'Tricky', 'When the system spends more time swapping pages in/out than executing instructions due to insufficient RAM/frames. Fixed by reducing multiprogramming or working-set tuning.'],
      ['Mutex vs Semaphore?', 'Must know', 'Mutex is a binary locking mechanism with ownership (only the locking thread unlocks). Semaphore is a signaling counter (binary or counting) allowing up to N threads access.'],
      ['What is a Race Condition & Critical Section?', 'High freq', 'A race condition happens when output depends on the unpredictable timing of concurrent threads modifying shared data inside a critical section.'],
      ['Context Switching & System Calls?', 'High freq', 'Context switching saves one process’s PCB/registers and loads another’s (pure overhead). System calls let user-mode apps safely request kernel-mode OS services (read, fork, open).']
    ]
  },
  {
    id: 'cn',
    title: 'Computer Networks',
    subtitle: 'Protocols & Web',
    iconName: 'network',
    tone: 3,
    cls: 'cn',
    desc: 'OSI vs TCP/IP, TCP handshake, DNS, HTTP/HTTPS, status codes, and routing.',
    resources: [
      ['Kurose & Ross', 'https://gaia.cs.umass.edu/kurose_ross/'],
      ['GeeksforGeeks CN', 'https://www.geeksforgeeks.org/computer-network-tutorials/'],
      ['MDN HTTP Guide', 'https://developer.mozilla.org/en-US/docs/Web/HTTP'],
      ['Cloudflare Learning', 'https://www.cloudflare.com/learning/']
    ],
    questions: [
      ['OSI (7 layers) vs TCP/IP (4 layers)?', 'Must know', 'OSI: Physical, Data Link, Network, Transport, Session, Presentation, Application. TCP/IP merges top 3 into Application and bottom 2 into Network Access.'],
      ['TCP vs UDP?', 'Must know', 'TCP is connection-oriented, reliable, ordered, with flow/congestion control (HTTP, email). UDP is connectionless, faster, lower overhead (video streaming, gaming, DNS).'],
      ['Explain the TCP 3-Way Handshake.', 'Must know', '1) Client sends SYN. 2) Server replies SYN-ACK. 3) Client sends ACK. Now both sides confirm sequence numbers and open a reliable full-duplex connection.'],
      ['What happens when you enter a URL in a browser?', 'Must know', 'DNS lookup → TCP handshake → TLS handshake (for HTTPS) → HTTP GET request → Server sends response → Browser parses HTML/CSS/JS and renders the page.'],
      ['HTTP vs HTTPS & how TLS works?', 'High freq', 'HTTPS wraps HTTP inside TLS encryption. Asymmetric keys exchange a session key during the TLS handshake; fast symmetric encryption secures the actual payload.'],
      ['How does DNS resolution work?', 'High freq', 'Browser/OS cache → Recursive Resolver → Root Server → TLD Server (.com/.in) → Authoritative Nameserver → returns the server’s IP address.'],
      ['GET vs POST vs PUT vs PATCH vs DELETE?', 'High freq', 'GET reads (safe, idempotent). POST creates (not idempotent). PUT replaces full resource (idempotent). PATCH updates partial fields. DELETE removes it.'],
      ['Common HTTP status codes?', 'Must know', '200 OK, 201 Created, 301 Moved Permanently, 400 Bad Request, 401 Unauthorized (not logged in), 403 Forbidden (no permission), 404 Not Found, 500 Internal Server Error.'],
      ['IPv4 vs IPv6 & what is NAT?', 'High freq', 'IPv4 uses 32-bit addresses (~4.3B); IPv6 uses 128-bit hex addresses. NAT maps many private local IPs behind one public IP to conserve IPv4 addresses.'],
      ['Hub vs Switch vs Router?', 'High freq', 'Hub (Layer 1) broadcasts to all ports. Switch (Layer 2) forwards smartly using MAC addresses inside a LAN. Router (Layer 3) connects different networks using IP addresses.']
    ]
  }
];

const resources = [
  ['DSA', 'code', 'Start with arrays, strings, lists, stacks, trees and graphs. Practice consistently.', [['LeetCode practice', 'https://leetcode.com/problemset/'], ['VisuAlgo', 'https://visualgo.net/en']]],
  ['Project Making', 'layers', 'Choose a real problem, build a working application, deploy it and document your decisions.', [['GitHub Skills', 'https://skills.github.com/'], ['MDN Learn web development', 'https://developer.mozilla.org/en-US/docs/Learn_web_development']]],
  ['Aptitude & reasoning', 'target', 'Practice quantitative aptitude, logical reasoning and verbal ability in timed sessions.', [['Khan Academy math', 'https://www.khanacademy.org/math'], ['British Council LearnEnglish', 'https://learnenglish.britishcouncil.org/']]],
  ['Resume', 'file', 'Use a clear one-page resume with measurable project outcomes and relevant skills.', [['MIT career resume resources', 'https://capd.mit.edu/resources/resumes/']]],
  ['Market skills', 'spark', 'Review recent job descriptions for your target role. Prioritize recurring skills and validate them through projects.', [['O*NET occupations', 'https://www.onetonline.org/'], ['MDN web development', 'https://developer.mozilla.org/en-US/docs/Learn_web_development']]]
];

const projectTopicFlow = [
  'Pick a real problem',
  'Design MVP & DB',
  'Build & test core flow',
  'Deploy live link',
  'Write README & resume bullets'
];

const projectTips = [
  { title: 'Build, don’t just copy', desc: 'Avoid tutorial clones. Add your own auth, API, or feature so you can defend every choice.' },
  { title: 'Always deploy live', desc: 'A working URL and clean README impress recruiters far more than screenshots alone.' },
  { title: '2 strong > 8 basic', desc: 'Two polished end-to-end projects beat a list of unfinished mini apps.' }
];

const dsaSheets = [
  { code: 'TUF', tone: 'tuf', name: 'Striver A2Z Sheet', bestFor: 'Best full roadmap', desc: 'Zero se placement tak step-by-step free DSA sheet aur clear order.', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/' },
  { code: 'NC', tone: 'nc', name: 'NeetCode 150', bestFor: 'Pattern-wise list', desc: 'Visual roadmap aur short video explanations patterns samajhne ke liye.', url: 'https://neetcode.io/roadmap' },
  { code: '150', tone: 'lc', name: 'LeetCode Top 150', bestFor: 'Fast interview revision', desc: 'Most repeated interview questions ka curated 150-problem plan.', url: 'https://leetcode.com/studyplan/top-interview-150/' }
];

const dsaPlatforms = [
  { code: 'LC', tone: 'lc', name: 'LeetCode', bestFor: 'Interviews & contests', desc: 'Daily interview questions aur weekly timed contests ke liye #1.', url: 'https://leetcode.com/problemset/' },
  { code: 'GFG', tone: 'gfg', name: 'GeeksforGeeks', bestFor: 'Concepts & dry runs', desc: 'Easy articles, examples aur Problem of the Day beginner ke liye.', url: 'https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/' },
  { code: 'CF', tone: 'cf', name: 'Codeforces', bestFor: 'Speed & contests', desc: 'Timed contests aur fast logical thinking sharp karne ke liye.', url: 'https://codeforces.com/problemset' },
  { code: 'HR', tone: 'hr', name: 'HackerRank', bestFor: 'Beginner warmup', desc: 'Syntax, arrays aur strings se bilkul easy start karne ke liye.', url: 'https://www.hackerrank.com/domains/data-structures' }
];

const dsaTopicFlow = [
  'Language & Arrays',
  'Hashing & Two Pointers',
  'Linked List, Stack & Queue',
  'Binary Search & Trees',
  'Graphs & DP'
];

const dsaLabStages = [
  { title: 'Language & Arrays', items: ['Prefix Sum & Kadane’s Algorithm', 'Two Pointers', 'Sliding Window'] },
  { title: 'Hashing & Binary Search', items: ['HashMap Frequency & Subarrays', 'Binary Search on Answer', 'Recursion & Backtracking'] },
  { title: 'LL, Stack & Queue', items: ['Fast & Slow Pointers', 'Reverse & Merge Linked List', 'Monotonic Stack / Queue'] },
  { title: 'Trees & Heaps', items: ['DFS Traversals & Level Order BFS', 'BST Validation & LCA', 'Priority Queue / Top-K'] },
  { title: 'Graphs & DP', items: ['Graph BFS/DFS & Topo Sort', 'Shortest Path (Dijkstra)', '1D & 2D Dynamic Programming'] }
];

const dsaTips = [
  { title: 'Stick to one language', desc: 'Pick C++, Java, or Python and stay consistent until placements.' },
  { title: 'Use the 25-minute rule', desc: 'Try alone first, read a hint if stuck, then re-code without looking.' },
  { title: 'Learn patterns, not code', desc: 'Master 150–200 pattern-based problems instead of rushing 500.' }
];

const sqlPlatforms = [
  { code: 'SB', tone: 'sb', name: 'SQLBolt', bestFor: 'Interactive basics', desc: 'Fast browser lessons for SELECT, JOIN, and GROUP BY.', url: 'https://sqlbolt.com/' },
  { code: 'L50', tone: 'l50', name: 'LeetCode SQL 50', bestFor: 'Placement queries', desc: '50-problem plan covering the exact SQL asked in interviews.', url: 'https://leetcode.com/studyplan/top-sql-50/' },
  { code: 'DL', tone: 'dl', name: 'DataLemur', bestFor: 'Real interview Qs', desc: 'Company-style SQL interview questions with clear walkthroughs.', url: 'https://datalemur.com/questions' },
  { code: 'PG', tone: 'pg', name: 'PostgreSQL Tutorial', bestFor: 'DB fundamentals', desc: 'Hands-on guide to schemas, constraints, views, and transactions.', url: 'https://www.postgresql.org/docs/current/tutorial.html' }
];

const sqlTopicFlow = [
  'SELECT & WHERE',
  'GROUP BY & HAVING',
  'JOINs',
  'Subqueries & CTEs',
  'Window Functions'
];

const sqlTips = [
  { title: 'Know execution order', desc: 'FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.' },
  { title: 'Master window functions', desc: 'ROW_NUMBER, RANK, DENSE_RANK, LAG, and LEAD appear often.' },
  { title: 'Pair with DBMS basics', desc: 'Revise NULL edge cases, 1NF–3NF normalization, and indexing.' }
];

const tasks = [
  ['Learn one programming language', 'Practice arrays and strings', 'Explore Git and build a small app'],
  ['Practice DSA weekly', 'Learn SQL and joins', 'Complete your first substantial project'],
  ['Complete a second substantial project', 'Revise DBMS, OOP, OS and networks', 'Practice aptitude and mock interviews'],
  ['Polish your one-page resume', 'Review DSA and SQL interview questions', 'Apply to roles and track interviews']
];

const BUILD_STEPS = [
  ['problem', 'Problem & scope'],
  ['wireframe', 'UI wireframe'],
  ['schema', 'Data & API design'],
  ['build', 'Core code & tests'],
  ['deploy', 'Live deployment'],
  ['pitch', 'README & pitch']
];

const projectCatalog = [
  {
    id: 'placement-tracker',
    title: 'Placement Application Tracker',
    category: 'Full-Stack',
    difficulty: 'intermediate',
    estimatedTime: '2 weeks',
    techStack: ['React / JS', 'Node.js', 'SQL / Firestore', 'Auth'],
    problem: 'Students juggle dozens of campus and off-campus applications across spreadsheets and miss interview follow-ups.',
    mvpFeatures: [
      'Application CRUD with company, role, CTC, status pipeline (Applied → OA → Interview → Offer)',
      'Upcoming interview & follow-up reminders with calendar/list filter',
      'Dashboard analytics showing conversion rate per stage'
    ],
    bonusFeatures: [
      'CSV import/export and resume version tagging per application',
      'Role-based peer/mentor review view or automated email digest reminders'
    ],
    dataModel: [
      'users (id, name, email, target_role)',
      'applications (id, user_id, company, role, stage, applied_at, deadline, notes)',
      'interviews (id, application_id, round_name, scheduled_at, feedback)'
    ],
    apiEndpoints: [
      'GET /api/applications?stage=&search=',
      'POST /api/applications',
      'PATCH /api/applications/:id/stage',
      'GET /api/analytics/funnel'
    ],
    interviewQuestions: [
      'How would you design the database schema to avoid duplicate applications and track stage history?',
      'How do you optimize dashboard aggregation queries as application rows grow to 100k+?',
      'How did you handle authentication and prevent one student from reading another student’s data?'
    ],
    resumeBullets: [
      'Built a full-stack placement tracking web app managing multi-stage interview pipelines with search, filters, and deadline alerts',
      'Designed relational/document schema separating applications and interview rounds for accurate funnel conversion analytics',
      'Implemented authenticated CRUD APIs with input validation and responsive mobile-first dashboard views'
    ]
  },
  {
    id: 'expense-analytics',
    title: 'Expense & Budget Analytics Ledger',
    category: 'Data & SQL',
    difficulty: 'beginner',
    estimatedTime: '1–2 weeks',
    techStack: ['PostgreSQL / SQLite', 'REST API', 'Charts', 'JavaScript'],
    problem: 'Hostel and college students struggle to see where monthly allowances go and overshoot budgets before month-end.',
    mvpFeatures: [
      'Add, edit, and categorize income/expense transactions with date filters',
      'Monthly category-wise spending breakdown and budget limit alerts',
      'Recurring expense tracking (rent, subscriptions, mess bill)'
    ],
    bonusFeatures: [
      'Split-expense calculator for roommates with settle-up balances',
      'Export monthly PDF/CSV report and year-over-year comparison'
    ],
    dataModel: [
      'categories (id, name, monthly_limit)',
      'transactions (id, user_id, category_id, amount, type, note, spent_on)',
      'budgets (id, user_id, month_key, total_limit)'
    ],
    apiEndpoints: [
      'GET /api/transactions?month=2026-12&category=',
      'POST /api/transactions',
      'GET /api/reports/monthly-summary',
      'PUT /api/budgets/:month'
    ],
    interviewQuestions: [
      'Why store money as integer paise/cents instead of floating-point numbers?',
      'Write a SQL query to find top 3 spending categories per month using window functions.',
      'How would you model shared roommate splits with double-entry accuracy?'
    ],
    resumeBullets: [
      'Developed an expense analytics platform using SQL aggregation queries for monthly category breakdowns and budget alerts',
      'Structured normalized schema with indexed date/category columns for fast filtering across multi-month ledgers',
      'Visualized spending trends and savings variance with responsive interactive summaries'
    ]
  },
  {
    id: 'campus-events',
    title: 'Campus Event & QR Ticketing Hub',
    category: 'Full-Stack',
    difficulty: 'intermediate',
    estimatedTime: '2–3 weeks',
    techStack: ['Node.js', 'SQL / Firestore', 'Auth', 'QR Codes'],
    problem: 'College clubs rely on scattered Google Forms and manual attendance sheets causing double-booking and slow entry queues.',
    mvpFeatures: [
      'Event catalog with search, club tags, seat capacity, and registration deadline',
      'Student one-click registration generating a unique check-in pass',
      'Organizer dashboard with live seat count and attendance check-in'
    ],
    bonusFeatures: [
      'Waitlist auto-promotion when registered students cancel',
      'Prevent race-condition overbooking with atomic DB transactions'
    ],
    dataModel: [
      'events (id, organizer_id, title, venue, starts_at, capacity, registered_count)',
      'registrations (id, event_id, user_id, ticket_code, status, checked_in_at)'
    ],
    apiEndpoints: [
      'GET /api/events?tag=&q=',
      'POST /api/events/:id/register',
      'POST /api/checkin/:ticketCode',
      'GET /api/organizer/events/:id/attendees'
    ],
    interviewQuestions: [
      'How do you prevent two students from booking the very last seat simultaneously?',
      'How would you design the QR ticket token so it cannot be forged or reused?',
      'Why use role-based authorization between organizers and students?'
    ],
    resumeBullets: [
      'Engineered a campus event and registration portal with live seat capacity enforcement and organizer check-in workflows',
      'Used atomic database transactions to eliminate overbooking race conditions during peak registration traffic',
      'Added role-based access control separating student registrations from organizer attendance dashboards'
    ]
  },
  {
    id: 'api-rate-limiter',
    title: 'API Gateway & Rate Limiter Service',
    category: 'Backend / API',
    difficulty: 'advanced',
    estimatedTime: '2–3 weeks',
    techStack: ['Node.js / Go', 'Redis / In-Memory', 'HTTP Proxying', 'Testing'],
    problem: 'Public APIs crash or incur huge bills when abusive clients send sudden request bursts without throttling.',
    mvpFeatures: [
      'Implement Token Bucket and Sliding Window rate-limiting algorithms',
      'Per-API-key configurable quotas with standard 429 & Retry-After headers',
      'Live request analytics showing allowed vs blocked counts and latency'
    ],
    bonusFeatures: [
      'Circuit breaker fallback and upstream health checks',
      'Automated load-test benchmark script comparing algorithms under concurrency'
    ],
    dataModel: [
      'api_keys (id, key_hash, owner, plan_limit_per_min, is_active)',
      'routes (id, path_prefix, upstream_url, timeout_ms)',
      'request_logs (timestamp, key_id, status_code, latency_ms)'
    ],
    apiEndpoints: [
      'ALL /proxy/* (throttled reverse proxy)',
      'POST /admin/keys',
      'PATCH /admin/keys/:id/quota',
      'GET /admin/metrics/summary'
    ],
    interviewQuestions: [
      'Compare Fixed Window, Sliding Window Log, and Token Bucket algorithms.',
      'How do you avoid race conditions when checking and incrementing counters across multiple server instances?',
      'Why should API keys be hashed in the database instead of stored in plaintext?'
    ],
    resumeBullets: [
      'Implemented a reverse-proxy API rate limiter supporting Token Bucket and Sliding Window throttling with RFC-compliant 429 headers',
      'Hashed issued API keys and tracked per-key latency, error rates, and quota utilization metrics',
      'Wrote unit and concurrency load tests verifying accurate throttling under burst traffic'
    ]
  },
  {
    id: 'resume-jd-matcher',
    title: 'AI Resume & Job Description Analyzer',
    category: 'AI & Smart',
    difficulty: 'intermediate',
    estimatedTime: '2 weeks',
    techStack: ['Node.js', 'Gemini API', 'Structured JSON', 'PDF Text'],
    problem: 'Students send generic resumes to every role and get filtered out by missing keywords or weak bullet framing.',
    mvpFeatures: [
      'Paste resume text and target JD to extract missing skills and matched keywords',
      'Generate tailored, action-verb bullet rewrites grounded in real student projects',
      'Checklist scorecard covering clarity, quantification, and role alignment'
    ],
    bonusFeatures: [
      'Save multiple tailored versions linked to specific companies',
      'Prompt-injection defense and strict JSON schema validation on AI output'
    ],
    dataModel: [
      'analyses (id, user_id, role_title, jd_text, score, missing_skills, created_at)',
      'rewrites (id, analysis_id, original_bullet, improved_bullet)'
    ],
    apiEndpoints: [
      'POST /api/analyze (server-side LLM structured JSON)',
      'GET /api/analyses',
      'POST /api/rewrite-bullet'
    ],
    interviewQuestions: [
      'Why must LLM API calls live on the backend rather than directly in the browser?',
      'How do you handle malformed or hallucinated JSON responses from an AI model?',
      'How would you keep latency low and avoid redundant token usage on repeated checks?'
    ],
    resumeBullets: [
      'Created a full-stack AI resume analyzer matching candidate skills against target job descriptions via structured JSON APIs',
      'Built server-side prompt validation and error handling for reliable, grounded ATS feedback and bullet improvements',
      'Added history comparison tracking resume alignment improvements across role applications'
    ]
  },
  {
    id: 'url-shortener',
    title: 'ShortLink Service with Click Analytics',
    category: 'Backend / API',
    difficulty: 'beginner',
    estimatedTime: '1–2 weeks',
    techStack: ['Node.js / Express', 'SQL', 'Base62', 'Caching'],
    problem: 'Long campaign and portfolio links are hard to share and provide zero visibility into clicks or referrers.',
    mvpFeatures: [
      'Generate short Base62 codes with optional custom alias and expiry date',
      'Fast HTTP 302 redirects with URL scheme validation (blocking javascript:/data:)',
      'Per-link click counter with daily trend and referrer breakdown'
    ],
    bonusFeatures: [
      'In-memory LRU cache for hot short codes to slash DB reads',
      'Collision retry handling and rate limiting on link creation'
    ],
    dataModel: [
      'links (id, short_code UNIQUE, target_url, owner_id, expires_at, created_at)',
      'clicks (id, link_id, clicked_at, referrer_host, user_agent_family)'
    ],
    apiEndpoints: [
      'POST /api/links',
      'GET /:code (redirect)',
      'GET /api/links/:code/stats',
      'DELETE /api/links/:code'
    ],
    interviewQuestions: [
      'How does Base62 encoding compare to random UUIDs for short URLs and collision risk?',
      'Why choose 302 vs 301 redirect when tracking click analytics?',
      'How would you protect against open-redirect phishing abuse?'
    ],
    resumeBullets: [
      'Built a Base62 URL shortener with custom aliases, expiration controls, and validated HTTP 302 redirection',
      'Added LRU caching for frequently accessed codes and aggregated daily click/referrer analytics in SQL',
      'Implemented strict URL scheme validation and per-user deletion ownership checks'
    ]
  },
  {
    id: 'dsa-streak-lab',
    title: 'DSA Revision & Spaced-Repetition Tracker',
    category: 'Full-Stack',
    difficulty: 'beginner',
    estimatedTime: '1–2 weeks',
    techStack: ['JavaScript', 'Firestore / SQL', 'Algorithms', 'UI'],
    problem: 'Students solve 200+ coding problems once, forget patterns before interviews, and fail to revisit weak topics.',
    mvpFeatures: [
      'Log solved problems with topic tag, difficulty, time complexity, and mistake notes',
      'Automatic spaced-repetition review queue (revisit in 3, 7, 14 days)',
      'Topic mastery heatmap (Arrays, DP, Graphs, Trees, Greedy)'
    ],
    bonusFeatures: [
      'Weekly target streak counter with company-wise tag filtering',
      'AI hint generator that nudges without spoiling the full solution'
    ],
    dataModel: [
      'problems (id, user_id, title, topic, difficulty, url, notes, next_review_at, interval_days)',
      'daily_logs (id, user_id, log_date, solved_count)'
    ],
    apiEndpoints: [
      'GET /api/problems/due-today',
      'POST /api/problems',
      'PATCH /api/problems/:id/review',
      'GET /api/stats/topics'
    ],
    interviewQuestions: [
      'Explain how your spaced-repetition scheduling interval algorithm works.',
      'How would you query due problems efficiently using composite indexes?',
      'How do you compute consecutive study streaks handling timezones cleanly?'
    ],
    resumeBullets: [
      'Designed a spaced-repetition DSA tracker scheduling coding revisions across 3/7/14-day intervals by confidence score',
      'Built topic-wise mastery breakdowns and daily streak tracking with timezone-safe date normalization',
      'Added structured mistake notes and problem links to accelerate interview revision cycles'
    ]
  },
  {
    id: 'sql-workbench',
    title: 'Interactive SQL Learning & Practice Sandbox',
    category: 'Data & SQL',
    difficulty: 'advanced',
    estimatedTime: '3 weeks',
    techStack: ['SQLite / DuckDB', 'SQL', 'Web Workers', 'REST API'],
    problem: 'Reading DBMS theory slides does not teach students how JOINs, indexes, and GROUP BY actually behave on real tables.',
    mvpFeatures: [
      'Curated problem sets (SELECT, JOIN, Subqueries, Window Functions) with sample datasets',
      'Run queries safely against an isolated read-only sandbox and compare output rows',
      'Show query execution plan / EXPLAIN hints for indexing intuition'
    ],
    bonusFeatures: [
      'Automated schema visualizer showing primary/foreign key relationships',
      'Teacher/community pack creation with automated test-case verification'
    ],
    dataModel: [
      'challenges (id, title, difficulty, schema_sql, seed_sql, expected_query, hints)',
      'submissions (id, user_id, challenge_id, query_text, passed, runtime_ms)'
    ],
    apiEndpoints: [
      'GET /api/challenges',
      'POST /api/challenges/:id/run',
      'GET /api/progress'
    ],
    interviewQuestions: [
      'How do you prevent malicious SQL (DROP TABLE, infinite CROSS JOIN) from damaging the host database?',
      'How would you compare two SQL result sets reliably when row order does not matter?',
      'What makes a B-Tree index speed up WHERE clauses but slow down bulk INSERTs?'
    ],
    resumeBullets: [
      'Engineered an isolated SQL practice sandbox supporting real-time query execution and automated result-set verification',
      'Designed progressive DBMS challenges covering joins, aggregations, subqueries, and window functions with hints',
      'Enforced read-only query sandboxing and execution timeouts to protect against destructive statements'
    ]
  },
  {
    id: 'mock-interviewer',
    title: 'AI Technical Mock Interviewer',
    category: 'AI & Smart',
    difficulty: 'advanced',
    estimatedTime: '2–3 weeks',
    techStack: ['Node.js', 'Gemini API', 'Audio / Text', 'State Machine'],
    problem: 'Students practice coding silently alone and freeze when asked to explain trade-offs out loud during live interviews.',
    mvpFeatures: [
      'Choose track (DSA, DBMS, OS, OOP, System Design) and difficulty level',
      'Multi-turn adaptive interview with follow-up probing questions',
      'Structured post-interview scorecard (Clarity, Correctness, Depth, Action items)'
    ],
    bonusFeatures: [
      'Timer mode simulating real 30-minute screening rounds',
      'Track score progression across sessions and revisit weak topics'
    ],
    dataModel: [
      'sessions (id, user_id, track, difficulty, status, overall_score, started_at)',
      'turns (id, session_id, role, message, feedback_note, created_at)'
    ],
    apiEndpoints: [
      'POST /api/sessions',
      'POST /api/sessions/:id/answer',
      'POST /api/sessions/:id/finish',
      'GET /api/sessions/history'
    ],
    interviewQuestions: [
      'How do you prevent users from accessing another user’s interview session history?',
      'How do you design the multi-turn state machine from active interview to finalized feedback report?',
      'How do you evaluate AI-generated grading consistency and avoid arbitrary scores?'
    ],
    resumeBullets: [
      'Built an adaptive mock-interview platform conducting multi-turn technical Q&A across DSA, DBMS, OS, and OOP tracks',
      'Implemented session state management and rubric-based post-interview feedback reports using structured Gemini APIs',
      'Persisted session history per authenticated user to track readiness improvements over time'
    ]
  },
  {
    id: 'collab-notes',
    title: 'Real-Time Study Notes & Quiz Rooms',
    category: 'Backend / API',
    difficulty: 'intermediate',
    estimatedTime: '2–3 weeks',
    techStack: ['WebSockets / SSE', 'Node.js', 'Markdown', 'Auth'],
    problem: 'Study groups pass static PDFs in chat groups where notes get buried and revision quizzes take manual effort.',
    mvpFeatures: [
      'Create subject rooms with invite codes and collaborative note updates',
      'Live presence indicator showing active study peers in the room',
      'Turn any room note into a quick MCQ self-quiz for revision'
    ],
    bonusFeatures: [
      'Version history snapshots to restore accidentally overwritten notes',
      'Offline draft buffering with conflict-safe reconnection'
    ],
    dataModel: [
      'rooms (id, owner_id, title, invite_code, subject)',
      'members (room_id, user_id, role, joined_at)',
      'notes (id, room_id, title, content, version, updated_by, updated_at)'
    ],
    apiEndpoints: [
      'POST /api/rooms',
      'POST /api/rooms/join',
      'WS /ws/rooms/:roomId',
      'POST /api/notes/:id/quiz'
    ],
    interviewQuestions: [
      'Compare WebSockets vs Server-Sent Events vs Long Polling for live study rooms.',
      'How do you handle two students editing the same note at the exact same second?',
      'How would you revoke a removed member’s access immediately across active WebSocket connections?'
    ],
    resumeBullets: [
      'Created collaborative study rooms supporting real-time note sync, live presence indicators, and invite-based access',
      'Handled reconnection state and optimistic version checks to prevent accidental overwrite conflicts',
      'Added role-scoped room permissions ensuring only members can read or edit shared notes'
    ]
  }
];

const names = {
  dashboard: 'Dashboard',
  roadmap: 'Learning roadmap',
  dsa: 'DSA lab',
  subjects: 'Core subjects',
  projects: 'Project lab',
  resume: 'Resume builder',
  assistant: 'AI study guide',
  login: 'Account & login'
};

const googleSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.56-5.17 3.56-8.83z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.27 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.37-2.29v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4-3.1z"/><path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4 3.1c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';

function defaultResume() {
  return {
    id: '',
    title: 'Placement Resume',
    template: 'classic',
    fullName: '',
    headline: 'Computer Science Undergraduate',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
    summary: '',
    skills: ['JavaScript', 'SQL', 'Data Structures', 'Git'],
    education: [{ school: '', degree: 'B.Tech in Computer Science', year: '2022 – 2026', score: '' }],
    experience: [],
    projects: [{ name: '', tech: '', link: '', details: '' }],
    achievements: []
  };
}

let state = {
  name: 'Student',
  year: 1,
  targetRole: '',
  checks: {}
};

try {
  const saved = JSON.parse(localStorage.getItem('dfd-state') || 'null');
  if (saved && [1, 2, 3, 4].includes(Number(saved.year))) {
    state = { ...state, ...saved, year: Number(saved.year), targetRole: String(saved.targetRole || '') };
  }
} catch { /* ignore storage errors */ }

let resumeDraft = defaultResume();
try {
  const savedRes = JSON.parse(localStorage.getItem('dfd-resume-draft') || 'null');
  if (savedRes && typeof savedRes === 'object') {
    resumeDraft = { ...defaultResume(), ...savedRes };
  }
} catch { /* ignore storage errors */ }

let authUser = null;
let authReady = false;
let authError = '';
let authBusy = false;
let savedResumes = [];
let savingResume = false;
let aiResumeBusy = '';
let trackedProjects = [];
try {
  const savedPrj = JSON.parse(localStorage.getItem('dfd-projects') || 'null');
  if (Array.isArray(savedPrj)) trackedProjects = savedPrj;
} catch { /* ignore */ }
let projectTab = 'library';
let projectFilterCat = 'All';
let projectFilterDiff = 'All';
let projectSearch = '';
let savingProjectId = '';
let aiArchitectBusy = false;
let aiArchitectError = '';
let aiArchitectResult = null;
let aiArchitectForm = { prompt: '', stack: '', difficulty: 'intermediate' };
let activeBlueprint = null;
let chatHistory = [];
let chatBusy = false;
let current = 'dashboard';
let toastTimer = null;

function saveLocalState() {
  try { localStorage.setItem('dfd-state', JSON.stringify(state)); } catch { /* ignore */ }
}

function saveLocalResume() {
  try { localStorage.setItem('dfd-resume-draft', JSON.stringify(resumeDraft)); } catch { /* ignore */ }
}

function saveLocalProjects() {
  try { localStorage.setItem('dfd-projects', JSON.stringify(trackedProjects)); } catch { /* ignore */ }
}

let dsaLabChecks = (() => {
  try { return JSON.parse(localStorage.getItem('dfd-dsa-lab') || '{}') || {}; } catch { return {}; }
})();

function saveLocalDsaLab() {
  try { localStorage.setItem('dfd-dsa-lab', JSON.stringify(dsaLabChecks)); } catch { /* ignore */ }
}

function showToast(msg, isError = false) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'toast show' + (isError ? ' error' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function safeUrl(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}(\/|$)/i.test(s)) return 'https://' + s;
  return '';
}

function yearLabel(y) {
  return y === 4 ? 'Final year' : `${y}${['st', 'nd', 'rd'][y - 1]} year`;
}

function links(ls) {
  return ls.map(([t, u]) => `<a class="resourceLink" href="${esc(safeUrl(u))}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`).join('');
}

function heading(t, d, go) {
  return `<div class="sectionhead"><div><h2>${esc(t)}</h2><p>${esc(d)}</p></div>${go ? `<button class="textbtn" data-go="${esc(go)}">View all →</button>` : ''}</div>`;
}

function pagehead(t, d) {
  return `<div class="pagehead"><h1>${esc(t)}</h1><p>${esc(d)}</p></div>`;
}

function yeargrid() {
  return `<div class="yeargrid">${years.map(([t, d], i) => `
    <button class="yearcard ${state.year === i + 1 ? 'selected' : ''}" data-year="${i + 1}">
      <span class="yearnum">0${i + 1}</span>
      ${state.year === i + 1 ? '<span class="badge">YOUR YEAR</span>' : ''}
      <strong>${esc(t)}</strong>
      <p>${esc(d)}</p>
    </button>
  `).join('')}</div>`;
}

function skillgrid() {
  return `<div class="focusgrid">${skills.map(([t, d, n, cls, kicker, attr, cta, tone]) => `
    <button class="focuscard ${cls}" ${attr}>
      <span class="iconbox tone${tone}">${icon(n)}</span>
      <div class="focusbody">
        <span class="focuskicker">${esc(kicker)}</span>
        <strong>${esc(t)}</strong>
        <p>${esc(d)}</p>
        <span class="linkline">${cta}</span>
      </div>
    </button>
  `).join('')}</div>`;
}

function progress() {
  const count = Object.values(state.checks || {}).filter(Boolean).length;
  return [count, Math.round((count / 12) * 100)];
}

async function syncProfilePatch(patch) {
  if (!authUser) return;
  try {
    await updateUserProfile(authUser.uid, patch);
  } catch (err) {
    showToast('Could not sync changes to your account.', true);
    console.error(err);
  }
}

function updateTopBar() {
  const topAuth = document.getElementById('topAuthBtn');
  const avatarBtn = document.getElementById('profile');
  if (topAuth) {
    if (authUser) {
      const first = (state.name || authUser.displayName || 'Account').split(' ')[0];
      topAuth.textContent = first;
      topAuth.classList.add('signedin');
    } else {
      topAuth.textContent = 'Sign in';
      topAuth.classList.remove('signedin');
    }
  }
  if (avatarBtn) {
    if (authUser?.photoURL) {
      avatarBtn.innerHTML = `<img src="${esc(safeUrl(authUser.photoURL))}" alt="${esc(state.name)}">`;
    } else {
      avatarBtn.textContent = (state.name.trim()[0] || 'S').toUpperCase();
    }
  }
}

function dashboard() {
  const [count, pct] = progress();
  const shipped = trackedProjects.filter((p) => p.status === 'completed' || p.status === 'deployed').length;
  return `<section class="hero">
    <div class="herotext">
      <span class="eyebrow">PLACEMENT PREPARATION HUB</span>
      <h1>Detach before<br><em>Disappointment.</em></h1>
      <p>Start early, build real skills and walk into placements with confidence. Your engineering career journey starts here.</p>
      <div class="heroactions">
        <button class="primary" data-go="roadmap">Explore your roadmap <span>→</span></button>
        <button class="secondary" data-go="resume">Build resume</button>
      </div>
    </div>
    <div class="heroart">${art}</div>
  </section>

  <section class="mindset-hero" aria-label="Bhai ki seedhi baat">
    <div>
      <span class="eyebrow">BHAI KI SEEDHI BAAT</span>
      <h2>Academics ko decent level par rakho, aur skills badhate raho.</h2>
      <p>College exams, attendance aur assignments ko steady maintain rakho — bina unnecessary stress ke. Saath me apni asli growth ke liye consistently skills badhate raho: <strong>DSA</strong> aur <strong>Project Making</strong>.</p>
      <span class="mindset-quote">“Decent CGPA + Strong Skills = Best Placement Combo.”</span>
    </div>
    <div class="mindset-slots">
      <button type="button" class="mslot" data-go="dsa">
        <span class="mslot-tag">SKILL 01</span>
        <strong>DSA Lab</strong>
        <small>Problem solving strong karo</small>
        <span class="mslot-cta">Start practice →</span>
      </button>
      <button type="button" class="mslot" data-go="projects">
        <span class="mslot-tag">SKILL 02</span>
        <strong>Project Lab</strong>
        <small>Real apps bana ke deploy karo</small>
        <span class="mslot-cta">Explore projects →</span>
      </button>
    </div>
  </section>

  ${heading('Your college journey', 'A clear path from first year to placement.')}
  ${yeargrid()}
  ${heading('Your placement order', '1) DSA Lab · 2) Project Lab · 3) Core Subjects (SQL, DBMS, OOP, OS & CN).', 'dsa')}
  ${skillgrid()}
  <div class="bottomgrid">
    <section class="panel">
      <h3>Your progress</h3>
      <p>${count} of 12 roadmap milestones completed</p>
      <div class="progressbar"><span style="width:${pct}%"></span></div>
      <button class="textbtn" data-go="roadmap">Update milestones →</button>
    </section>
    <section class="panel">
      <h3>Build your proof</h3>
      <p>${trackedProjects.length} tracked project${trackedProjects.length === 1 ? '' : 's'} (${shipped}/2 shipped target) · Keep your one-page resume updated.</p>
      <div class="quickbtns">
        <button class="primary sm" data-go="projects">Open project lab →</button>
        <button class="secondary sm" data-go="resume">Resume builder</button>
      </div>
    </section>
  </div>`;
}

const industryRoles = [
  { code: 'AI', tone: 'nc', name: 'AI Engineer', focus: 'LLMs · RAG · Python', desc: 'AI apps, LLM integrations, prompt engineering, RAG aur evaluation seekho.' },
  { code: 'DA', tone: 'gfg', name: 'Data Analyst', focus: 'SQL · Excel · BI', desc: 'Data cleaning, SQL queries, Power BI/Tableau aur business insights.' },
  { code: 'FS', tone: 'lc', name: 'Full-Stack Developer', focus: 'React · APIs · DB', desc: 'Frontend se backend, database aur live deployment tak complete apps.' },
  { code: 'DS', tone: 'dl', name: 'Data Scientist', focus: 'Stats · ML · Python', desc: 'Probability, feature engineering, ML models aur experimentation.' },
  { code: 'DO', tone: 'cf', name: 'Cloud & DevOps', focus: 'Linux · Docker · CI/CD', desc: 'Containers, automated pipelines, AWS/GCP basics aur monitoring.' },
  { code: 'CS', tone: 'tuf', name: 'Cybersecurity', focus: 'Networks · OWASP · Linux', desc: 'Web security, auth hardening, vulnerabilities aur network defense.' }
];

let lastRoleRequested = '';

async function fetchRoleRoadmap(roleName) {
  const role = String(roleName || '').trim().slice(0, 80);
  if (!role) return;
  lastRoleRequested = role;
  const dlg = document.getElementById('roleRoadmapDialog');
  if (!dlg) return;

  dlg.innerHTML = `
    <div class="bpmodalhead">
      <div>
        <span class="bpcat">AI INDUSTRY ROADMAP</span>
        <h2>${esc(role)}</h2>
      </div>
      <button type="button" class="bpclose" id="closeRoleRoadmapBtn" aria-label="Close">×</button>
    </div>
    <div class="rm-loading">
      <div class="rm-spinner" aria-hidden="true"></div>
      <strong>Fetching latest roadmap for ${esc(role)}…</strong>
      <p style="margin:6px 0 0">AI industry trend ke hisaab se step-by-step plan bana raha hai.</p>
    </div>`;
  if (!dlg.open) dlg.showModal();

  try {
    const res = await fetch('/api/role-roadmap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'Could not fetch AI roadmap right now.');
    }
    const rm = data.roadmap;
    if (!rm) throw new Error('Invalid roadmap response received.');
    dlg.innerHTML = `
      <div class="bpmodalhead">
        <div>
          <span class="bpcat">AI INDUSTRY ROADMAP · CURRENT GUIDE</span>
          <h2>${esc(rm.role || role)}</h2>
        </div>
        <button type="button" class="bpclose" id="closeRoleRoadmapBtn" aria-label="Close">×</button>
      </div>
      <p style="color:#3f4d66;font-size:14px;line-height:1.55;margin:0 0 12px">${esc(rm.summary)}</p>
      ${Array.isArray(rm.coreTools) && rm.coreTools.length ? `
        <div class="techrow" style="margin-bottom:14px">
          ${rm.coreTools.map((t) => `<span class="techchip">${esc(t)}</span>`).join('')}
        </div>` : ''}
      <div class="bpsection" style="margin-top:0;padding-top:12px">
        <h4>Kya padhna hai (Step-by-step)</h4>
        ${(rm.phases || []).map((ph, i) => `
          <div class="rm-phase">
            <div class="rm-phasehead">
              <strong>0${i + 1}. ${esc(ph.step)}</strong>
              <span>${esc(ph.duration)}</span>
            </div>
            <ul>${(ph.topics || []).map((topic) => `<li>${esc(topic)}</li>`).join('')}</ul>
          </div>
        `).join('')}
      </div>
      ${Array.isArray(rm.starterProjects) && rm.starterProjects.length ? `
        <div class="bpsection">
          <h4>Portfolio project ideas</h4>
          <ul>${rm.starterProjects.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>` : ''}
      ${rm.internshipTip ? `<div class="bhaifoot" style="margin-top:14px"><strong>Internship tip:</strong> ${esc(rm.internshipTip)}</div>` : ''}
      <div class="actions" style="margin-top:16px">
        <button type="button" class="secondary sm" id="retryRoleRoadmapBtn">Refresh roadmap</button>
        <button type="button" class="primary sm" id="closeRoleRoadmapFooterBtn">Got it</button>
      </div>`;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to fetch roadmap right now.';
    dlg.innerHTML = `
      <div class="bpmodalhead">
        <div>
          <span class="bpcat">AI INDUSTRY ROADMAP</span>
          <h2>${esc(role)}</h2>
        </div>
        <button type="button" class="bpclose" id="closeRoleRoadmapBtn" aria-label="Close">×</button>
      </div>
      <div class="rm-error">
        <strong>Roadmap load nahi ho paya</strong>
        <p style="margin:6px 0 0">${esc(msg)}</p>
      </div>
      <div class="actions" style="margin-top:16px">
        <button type="button" class="secondary sm" id="closeRoleRoadmapFooterBtn">Close</button>
        <button type="button" class="primary sm" id="retryRoleRoadmapBtn">Try again</button>
      </div>`;
  }
}

function roadmap() {
  return `${pagehead('Learning roadmap', 'Engineering ke 4 saal ka seedha plan — kam cheezein, solid grip, aur modern roles.')}
    <section class="rm-hero">
      <span class="eyebrow">4 SAAL KA SIMPLE PLAN</span>
      <h2>Engineering me 4 saal hain tumhare paas — bas kuch hi cheezein seekhni hain.</h2>
      <p>Har technology ke piche mat bhaago. Poora focus <strong>2 main skills</strong> pe rakho — <strong>DSA</strong> aur <strong>Projects</strong> — aur unhi ke basis pe college me <strong>internship</strong> bhi kar lena.</p>
      <div class="rm-pills">
        <span class="hot">01 · DSA</span>
        <span class="hot">02 · Projects</span>
        <span>03 · Internship</span>
      </div>
    </section>

    <div class="rm-skills">
      <article class="rm-skillcard">
        <div class="rm-skilltop">
          <span class="iconbox tone0">${icon('code')}</span>
          <span class="rm-tag">Main skill 01</span>
        </div>
        <h3>DSA (Problem Solving)</h3>
        <p>Zero se start karo, ek sheet pakdo aur roz 1–2 sawal solve karo. Placement coding rounds aur interviews yahin se nikalenge.</p>
        <button type="button" class="primary sm" data-go="dsa">Open DSA Lab →</button>
      </article>

      <article class="rm-skillcard proj">
        <div class="rm-skilltop">
          <span class="iconbox tone2">${icon('layers')}</span>
          <span class="rm-tag">Main skill 02</span>
        </div>
        <h3>Projects (Proof of Work)</h3>
        <p>Sirf theory se kaam nahi chalega. Kam se kam 2 real apps banao, live deploy karo aur apne resume me attach karo.</p>
        <button type="button" class="primary sm" data-go="projects">Open Project Lab →</button>
      </article>
    </div>

    <div class="rm-intern">
      <div>
        <strong>Skills ke basis pe Internship bhi kar lena</strong>
        <p>Jaise hi DSA basics + 1–2 working projects ready hon, internships apply karna start karo. Real team experience resume ko sabse zyada boost deta hai.</p>
      </div>
      <button type="button" class="secondary sm" data-go="resume">Build resume →</button>
    </div>

    <section class="rm-roles" aria-label="Modern industry roles">
      <div class="rm-roleshead">
        <div>
          <span class="eyebrow">AI-POWERED ROLE EXPLORER</span>
          <h2>Modern Industry Roles</h2>
          <p>AI Engineer kaise bane, Data Analyst kaise bane — kisi bhi role pe click karo aur AI se latest basic roadmap jaano ki kya padhna hai.</p>
        </div>
      </div>
      <div class="rm-rolegrid">
        ${industryRoles.map((r) => `
          <article class="rm-rolecard">
            <div class="rm-roletop">
              <span class="platbadge ${esc(r.tone)}" aria-hidden="true">${esc(r.code)}</span>
              <div>
                <strong>${esc(r.name)}</strong>
                <small>${esc(r.focus)}</small>
              </div>
            </div>
            <p>${esc(r.desc)}</p>
            <button type="button" class="rm-rolebtn" data-role-roadmap="${esc(r.name)}">
              <span>${esc(r.name)} roadmap</span>
              <span aria-hidden="true">→</span>
            </button>
          </article>
        `).join('')}
      </div>
      <form class="rm-custom" id="customRoleForm">
        <input id="customRoleInput" maxlength="80" placeholder="Koi aur role search karo (e.g. Backend Engineer, Android Dev, MLOps)">
        <button type="submit" class="primary sm">Get AI Roadmap →</button>
      </form>
    </section>`;
}

function resourceCard(p) {
  return `<a class="platcard" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer">
    <div class="plattop">
      <span class="platbadge ${esc(p.tone)}" aria-hidden="true">${esc(p.code)}</span>
      <div class="platmeta">
        <strong>${esc(p.name)}</strong>
        <span>${esc(p.bestFor)}</span>
      </div>
      <span class="platarrow" aria-hidden="true">↗</span>
    </div>
    <p>${esc(p.desc)}</p>
  </a>`;
}

function resourceHub(kind, id, eyebrow, title, subtitle, pills, items, gridClass, flowSteps, tips) {
  return `<section class="reshub ${kind}" id="${id}">
    <div class="reshubhead">
      <div>
        <span class="eyebrow"${kind === 'sql' ? ' style="color:#1e7359"' : ''}>${eyebrow}</span>
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
      <div class="reshubbadges">
        <span class="hubpill solid">${pills[0]}</span>
        <span class="hubpill">${pills[1]}</span>
      </div>
    </div>
    <div class="reshubbody">
      <div class="platgrid${gridClass ? ' ' + gridClass : ''}">
        ${items.map(resourceCard).join('')}
      </div>
      <div class="flowwrap">
        <div class="flowlabel">Recommended order</div>
        <div class="topicflow" aria-label="${esc(title)} learning order">
          ${flowSteps.map((step, i) => `${i > 0 ? '<span class="topicarrow" aria-hidden="true">→</span>' : ''}<span class="topicstep"><span class="stepnum">0${i + 1}</span>${esc(step)}</span>`).join('')}
        </div>
      </div>
      <div class="tipgrid">
        ${tips.map((tip, i) => `<div class="tipcard"><strong><i>0${i + 1}</i> ${esc(tip.title)}</strong><p>${esc(tip.desc)}</p></div>`).join('')}
      </div>
    </div>
  </section>`;
}

function dsaLabStats() {
  const total = dsaLabStages.reduce((sum, s) => sum + s.items.length, 0);
  let done = 0;
  dsaLabStages.forEach((s, si) => s.items.forEach((_, ii) => {
    if (dsaLabChecks[`${si}-${ii}`]) done++;
  }));
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

function openDsaBhaiModal() {
  const dlg = document.getElementById('dsaBhaiDialog');
  if (!dlg) return;
  const tips = [
    ['01', 'Shuru me kisi se nahi hota', 'Har coder Arrays aur Loops pe 2–3 hafte atka hai. Tu akela nahi hai.'],
    ['02', '25 min rule follow kar', 'Khud try kar, phir hint/video dekh aur band karke khud code likh.'],
    ['03', 'Easy pakad, confidence bana', 'Pehle 25–30 Easy solve kar. Medium apne aap easy lagne lagega.'],
    ['04', 'Patterns samajh, ratta nahi', 'Wahi 15 patterns ghum-phir ke aate hain. Ek baar pakda to sorted.'],
    ['05', 'Sabkuch dhire-dhire ho jayega', 'Roz bas 1 sawal. Practice se brain train hota hai — rukna mat bas.']
  ];
  dlg.innerHTML = `
    <div class="bhaihero">
      <div class="bhaihero-top">
        <span class="bhaieyebrow">BHAI KI BAAT · RUKNA MAT</span>
        <button type="button" class="bhaiclose" id="closeDsaBhaiBtn" aria-label="Close">×</button>
      </div>
      <h2>Sabkuch dhire-dhire practice se ho jayega, bhai.</h2>
      <p>Aaj jo mushkil lag raha hai, 30 din baad wahi easy lagega. Bas roz thoda-thoda karte reh.</p>
      <div class="bhaitimeline">
        <div class="bhaimile"><b>DAY 1</b><span>Confused (Normal hai)</span></div>
        <div class="bhaimile"><b>DAY 30</b><span>Logic dikhne lagta hai</span></div>
        <div class="bhaimile hot"><b>DAY 90</b><span>Interview ready</span></div>
      </div>
    </div>
    <div class="bhaibody">
      <ul class="bhailist">
        ${tips.map(([num, title, desc]) => `<li><span class="bhainum">${num}</span><div><strong>${esc(title)}</strong><p>${esc(desc)}</p></div></li>`).join('')}
      </ul>
      <div class="bhaifoot">
        <strong>Ek chhota wada kar:</strong> Aaj bas 1 Easy sawal khol aur try kar. Baaki sab practice sambhal legi.
      </div>
      <div class="actions" style="margin-top:16px">
        <button type="button" class="primary" id="closeDsaBhaiFooterBtn">Samjh gaya bhai, ja raha sone ab 😂</button>
      </div>
    </div>`;
  dlg.showModal();
}

function dsaLabPage() {
  const { done, total, pct } = dsaLabStats();

  return `${pagehead('DSA lab', 'Bilkul zero se start kar rahe ho? Yaha sirf wahi hai jo sach me kaam aata hai — no clutter.')}
    <section class="dsaintro">
      <div class="dsabegin">
        <span class="eyebrow">BILKUL SHURU SE</span>
        <h2>DSA kya hai aur kaise padhna hai?</h2>
        <p><strong>Simple bhasha me:</strong> Data ko sahi tarike se store karna (Arrays, Maps, Trees) aur problem fast solve karne ka tarika (Algorithms). Placement interviews me logic yahi se check hota hai.</p>
        <div class="dsasteps">
          <div class="dsastepbox"><b>STEP 01</b><span>1 language chuno (C++, Java ya Python)</span></div>
          <div class="dsastepbox"><b>STEP 02</b><span>Loops, Arrays aur Strings se start</span></div>
          <div class="dsastepbox"><b>STEP 03</b><span>Roz 1–2 Easy sawal khud try karo</span></div>
          <div class="dsastepbox"><b>STEP 04</b><span>Atko to hint dekho, phir khud likho</span></div>
        </div>
      </div>
      <button type="button" class="golabtn" id="openDsaBhaiBtn" aria-label="Nahi ho raha kya? Open big brother guide">
        <strong>Nahi ho<br>raha kya?</strong>
        <span>Click kar bhai →</span>
      </button>
    </section>

    <section class="reshub dsa" id="res0">
      <div class="reshubhead">
        <div>
          <span class="eyebrow">SECTION 01 · SHEETS</span>
          <h2>DSA Practice Sheets</h2>
          <p>Kisi ek sheet ko pakad ke end tak finish karo — sheet switching band karo.</p>
        </div>
        <div class="reshubbadges">
          <span class="hubpill solid">${dsaSheets.length} Sheets</span>
          <span class="hubpill">Step-by-step</span>
        </div>
      </div>
      <div class="reshubbody">
        <div class="platgrid">
          ${dsaSheets.map(resourceCard).join('')}
        </div>
        <div class="flowwrap">
          <div class="flowlabel">Recommended order</div>
          <div class="topicflow" aria-label="DSA learning order">
            ${dsaTopicFlow.map((step, i) => `${i > 0 ? '<span class="topicarrow" aria-hidden="true">→</span>' : ''}<span class="topicstep"><span class="stepnum">0${i + 1}</span>${esc(step)}</span>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="reshub dsa" id="dsa-platforms">
      <div class="reshubhead">
        <div>
          <span class="eyebrow">SECTION 02 · PLATFORMS</span>
          <h2>DSA Practice Platforms</h2>
          <p>Daily question solving aur timed contests ke liye best platforms.</p>
        </div>
        <div class="reshubbadges">
          <span class="hubpill solid">${dsaPlatforms.length} Platforms</span>
          <span class="hubpill">1–2 Qs daily</span>
        </div>
      </div>
      <div class="reshubbody">
        <div class="platgrid sqlgrid">
          ${dsaPlatforms.map(resourceCard).join('')}
        </div>
        <div class="tipgrid">
          ${dsaTips.map((tip, i) => `<div class="tipcard"><strong><i>0${i + 1}</i> ${esc(tip.title)}</strong><p>${esc(tip.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="paidcard" aria-label="Paid course advice">
      <div class="paidhead">
        <h3>Kya kisi ka paid DSA course lena chahiye?</h3>
        <span class="paidpill">Sidha jawab: Nahi bhai</span>
      </div>
      <p>Sach bolu to bilkul zaroorat nahi hai. Upar di gayi <strong>free sheets aur platforms</strong> se hi hazaaron students placements nikal rahe hain. Paid course me magic nahi hota — mehnat aur consistency khud ki hi lagti hai.</p>
      <div class="paidsplit">
        <div class="paidopt best">
          <strong>Free se padho (Best — 95% students)</strong>
          Khud roz 45–60 min nikal sakte ho to ek rupaya mat kharch karo.
        </div>
        <div class="paidopt">
          <strong>Paid sirf tab socho</strong>
          Jab bina deadline ya doubt support ke bilkul shuru nahi kar paa rahe.
        </div>
      </div>
    </section>

    <section class="dsalabpanel" aria-label="DSA pattern checklist">
      <div class="dsalabhead">
        <div>
          <h2>Pattern tracker (${done}/${total})</h2>
          <p>Jab koi pattern khud se code kar pao, tick maar dena — ${pct}% complete.</p>
        </div>
        <button type="button" class="secondary sm" id="resetDsaChecksBtn">Reset</button>
      </div>
      <div class="progressbar"><span style="width:${pct}%"></span></div>
      <div class="dsastagegrid">
        ${dsaLabStages.map((stage, si) => {
          const sDone = stage.items.filter((_, ii) => dsaLabChecks[`${si}-${ii}`]).length;
          const allDone = sDone === stage.items.length;
          return `<div class="dsastage${allDone ? ' done' : ''}">
            <div class="dsastagehead">
              <strong><span class="stepnum">0${si + 1}</span>${esc(stage.title)}</strong>
              <span>${sDone}/${stage.items.length}</span>
            </div>
            ${stage.items.map((label, ii) => {
              const key = `${si}-${ii}`;
              const checked = Boolean(dsaLabChecks[key]);
              return `<label class="dsacheck${checked ? ' checked' : ''}"><input type="checkbox" data-dsacheck="${key}"${checked ? ' checked' : ''}><span>${esc(label)}</span></label>`;
            }).join('')}
          </div>`;
        }).join('')}
      </div>
    </section>

    <div class="corestrip" style="margin:0">
      <span><strong>Next priority:</strong> DSA ke saath <strong>Project Lab</strong> (2 live apps) aur <strong>Core subjects</strong> chalne do.</span>
      <div class="quickbtns" style="margin:0">
        <button type="button" class="textbtn" data-go="projects">Open Project Lab →</button>
        <button type="button" class="textbtn" data-go="subjects">Core subjects →</button>
      </div>
    </div>`;
}

function subjectPage() {
  return `${pagehead('Engineering core that matters more', 'Charo core subjects aur unke best free resources — har card ke button se most asked interview questions kholo.')}
    <div class="coregrid">
      ${subjects.map((sub) => `
        <article class="corecard ${esc(sub.cls)}">
          <div class="corecardtop">
            <span class="iconbox tone${sub.tone}">${icon(sub.iconName)}</span>
            <div class="corecardmeta">
              <span>${esc(sub.subtitle)}</span>
              <h2>${esc(sub.title)}</h2>
            </div>
            <span class="coreqpill">${sub.questions.length} Qs</span>
          </div>
          <p>${esc(sub.desc)}</p>
          <div class="corelinks">
            ${sub.resources.map(([label, url]) => `<a class="corelinkchip" href="${esc(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}
          </div>
          <button type="button" class="corecardfoot" data-core-open="${esc(sub.id)}">
            <span>View most asked interview questions</span>
            <span aria-hidden="true">→</span>
          </button>
        </article>
      `).join('')}
    </div>`;
}

function openCoreQuestionsModal(subjectId) {
  const sub = subjects.find((s) => s.id === subjectId);
  const dlg = document.getElementById('coreQDialog');
  if (!sub || !dlg) return;
  dlg.innerHTML = `
    <div class="bpmodalhead">
      <div>
        <span class="bpcat">${esc(sub.subtitle)} · ${sub.questions.length} Most Asked Questions</span>
        <h2>${esc(sub.title)}</h2>
      </div>
      <button type="button" class="bpclose" id="closeCoreQBtn" aria-label="Close">×</button>
    </div>
    <div class="corelinks" style="margin-bottom:6px">
      ${sub.resources.map(([label, url]) => `<a class="corelinkchip" href="${esc(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}
    </div>
    <div class="qlist">
      ${sub.questions.map(([q, tag, ans], i) => `
        <details class="qitem"${i === 0 ? ' open' : ''}>
          <summary>
            <span class="qnum">${String(i + 1).padStart(2, '0')}</span>
            <span class="qtext">${esc(q)}</span>
            <span class="qtag${tag === 'Must know' ? ' hot' : ''}">${esc(tag)}</span>
          </summary>
          <p class="qans">${esc(ans)}</p>
        </details>
      `).join('')}
    </div>
    <div class="actions" style="margin-top:16px">
      <button type="button" class="secondary" id="closeCoreQFooterBtn">Close</button>
    </div>`;
  dlg.showModal();
}

function projectStatusLabel(s) {
  return { idea: 'Idea', in_progress: 'In progress', completed: 'Completed', deployed: 'Deployed' }[s] || 'Idea';
}

function buildChecklistPct(list) {
  const done = Array.isArray(list) ? list.filter(Boolean).length : 0;
  return Math.round((done / BUILD_STEPS.length) * 100);
}

function sendProjectToResume(item) {
  const name = String(item.title || 'Project').trim().slice(0, 100);
  const tech = Array.isArray(item.techStack) ? item.techStack.join(', ') : String(item.tech || '');
  const link = safeUrl(item.demoUrl || item.githubUrl || '');
  let details = '';
  if (Array.isArray(item.resumeBullets) && item.resumeBullets.length) {
    details = item.resumeBullets.join('\n').slice(0, 600);
  } else if (item.summary) {
    details = String(item.summary).trim().slice(0, 600);
  }
  if (!Array.isArray(resumeDraft.projects)) resumeDraft.projects = [];
  const emptyIdx = resumeDraft.projects.findIndex((p) => !p.name && !p.details);
  const entry = { name, tech: tech.slice(0, 120), link: link.slice(0, 200), details };
  if (emptyIdx >= 0) {
    resumeDraft.projects[emptyIdx] = entry;
  } else if (resumeDraft.projects.length < 8) {
    resumeDraft.projects.push(entry);
  } else {
    showToast('Resume already has 8 projects. Remove one first.', true);
    return;
  }
  saveLocalResume();
  showToast(`Added "${name}" to Resume Builder.`);
  location.hash = 'resume';
}

function openBlueprintModal(bp) {
  activeBlueprint = bp;
  const dlg = document.getElementById('blueprintDialog');
  if (!dlg) return;
  dlg.innerHTML = `
    <div class="bpmodalhead">
      <div>
        <span class="bpcat">${esc(bp.category || 'Custom Blueprint')}</span>
        <h2>${esc(bp.title)}</h2>
        <div class="bpmeta">
          <span class="diffbadge diff-${esc(bp.difficulty || 'intermediate')}">${esc(bp.difficulty || 'intermediate')}</span>
          <span class="timepill">Est. ${esc(bp.estimatedTime || '2 weeks')}</span>
        </div>
      </div>
      <button type="button" class="bpclose" id="closeBpBtn" aria-label="Close">×</button>
    </div>
    <p style="margin:0 0 12px;color:#344156;line-height:1.55">${esc(bp.problem || '')}</p>
    <div class="techrow">${(bp.techStack || []).map((t) => `<span class="techchip">${esc(t)}</span>`).join('')}</div>
    <div class="bpcols bpsection">
      <div>
        <h4>Must-build MVP</h4>
        <ul>${(bp.mvpFeatures || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      <div>
        <h4>Standout bonus</h4>
        <ul>${(bp.bonusFeatures || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="bpcols bpsection">
      <div>
        <h4>Data model starter</h4>
        <div class="codeblock">${esc((bp.dataModel || []).join('\n'))}</div>
      </div>
      <div>
        <h4>Key API endpoints</h4>
        <div class="codeblock">${esc((bp.apiEndpoints || []).join('\n'))}</div>
      </div>
    </div>
    <div class="bpsection">
      <h4>Recruiter interview questions</h4>
      <ul>${(bp.interviewQuestions || []).map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
    </div>
    <div class="bpsection">
      <h4>Resume-ready impact bullets</h4>
      <ul>${(bp.resumeBullets || []).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>
    <div class="actions" style="flex-wrap:wrap;justify-content:space-between;margin-top:20px">
      <button type="button" class="secondary" id="bpSendResumeBtn">Add to Resume Builder</button>
      <div style="display:flex;gap:8px">
        <button type="button" class="secondary" id="closeBpFooterBtn">Close</button>
        <button type="button" class="primary" id="bpTrackBtn">+ Track this project</button>
      </div>
    </div>`;
  dlg.showModal();
}

async function trackFromBlueprint(bp) {
  const newItem = {
    id: `prj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: String(bp.title || 'New Project').slice(0, 100),
    status: 'idea',
    difficulty: ['beginner', 'intermediate', 'advanced'].includes(bp.difficulty) ? bp.difficulty : 'intermediate',
    tech: Array.isArray(bp.techStack) ? bp.techStack.join(', ').slice(0, 200) : String(bp.tech || '').slice(0, 200),
    summary: String(bp.problem || bp.summary || '').slice(0, 600),
    githubUrl: '',
    demoUrl: '',
    notes: Array.isArray(bp.interviewQuestions) && bp.interviewQuestions.length
      ? 'Interview prep: ' + bp.interviewQuestions[0]
      : '',
    checklist: ['problem']
  };
  trackedProjects.unshift(newItem);
  saveLocalProjects();
  if (authUser) {
    try {
      const savedId = await saveUserProject(authUser.uid, newItem.id, newItem);
      newItem.id = savedId;
      saveLocalProjects();
    } catch (err) {
      console.error(err);
      showToast('Added locally — cloud sync failed.', true);
    }
  }
  projectTab = 'tracker';
  render();
  showToast(`Tracking "${newItem.title}" in My Projects.`);
}

function projectsLibraryView() {
  const cats = ['All', 'Full-Stack', 'Backend / API', 'Data & SQL', 'AI & Smart'];
  const q = projectSearch.trim().toLowerCase();
  const filtered = projectCatalog.filter((p) => {
    if (projectFilterCat !== 'All' && p.category !== projectFilterCat) return false;
    if (projectFilterDiff !== 'All' && p.difficulty !== projectFilterDiff) return false;
    if (q) {
      const hay = `${p.title} ${p.problem} ${p.category} ${p.techStack.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return `
    <div class="filterbar">
      <input class="filtersearch" id="projectSearchInput" placeholder="Search title, stack, or topic..." value="${esc(projectSearch)}" aria-label="Search projects">
      <div class="filterchips">
        ${cats.map((c) => `<button type="button" data-pcat="${esc(c)}" class="${projectFilterCat === c ? 'active' : ''}">${esc(c)}</button>`).join('')}
      </div>
      <select class="filterselect" id="projectDiffSelect" aria-label="Filter by difficulty">
        <option value="All" ${projectFilterDiff === 'All' ? 'selected' : ''}>All levels</option>
        <option value="beginner" ${projectFilterDiff === 'beginner' ? 'selected' : ''}>Beginner</option>
        <option value="intermediate" ${projectFilterDiff === 'intermediate' ? 'selected' : ''}>Intermediate</option>
        <option value="advanced" ${projectFilterDiff === 'advanced' ? 'selected' : ''}>Advanced</option>
      </select>
    </div>
    ${filtered.length ? `<div class="bpgrid">${filtered.map((p) => `
      <article class="bpcard">
        <div class="bptop">
          <span class="bpcat">${esc(p.category)}</span>
          <div class="bpmeta">
            <span class="diffbadge diff-${esc(p.difficulty)}">${esc(p.difficulty)}</span>
            <span class="timepill">${esc(p.estimatedTime)}</span>
          </div>
        </div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.problem)}</p>
        <div class="techrow">${p.techStack.map((t) => `<span class="techchip">${esc(t)}</span>`).join('')}</div>
        <ul>${p.mvpFeatures.slice(0, 2).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <div class="bpactions">
          <button type="button" class="secondary sm" data-open-bp="${esc(p.id)}">View blueprint</button>
          <button type="button" class="primary sm" data-track-bp="${esc(p.id)}">+ Track</button>
          <button type="button" class="aiBtn" data-resume-bp="${esc(p.id)}">→ Resume</button>
        </div>
      </article>
    `).join('')}</div>` : `<div class="emptycard"><h3>No matching projects</h3><p>Try clearing your search or switching filters.</p><button type="button" class="secondary sm" id="resetProjectFiltersBtn">Reset filters</button></div>`}`;
}

function projectsTrackerView() {
  const signInHint = !authUser
    ? `<div class="signinbanner"><span>Sign in to sync your tracked projects across devices. Guests save locally in this browser.</span><button class="secondary sm" data-go="login">Sign in</button></div>`
    : '';

  return `${signInHint}
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap">
      <p style="margin:0;color:var(--muted);font-size:14px">Track build stages, live links, checklist steps, and interview trade-offs for your portfolio.</p>
      <button type="button" class="primary sm" id="addCustomProjectBtn">+ Add custom project</button>
    </div>
    ${trackedProjects.length ? `<div class="trackerlist">${trackedProjects.map((item, idx) => {
      const pct = buildChecklistPct(item.checklist);
      const checkedSet = new Set(Array.isArray(item.checklist) ? item.checklist : []);
      return `
        <article class="trackcard">
          <div class="trackhead">
            <div class="tracktitlewrap">
              <input class="tracktitleinput" data-pfield="${idx}:title" maxlength="100" value="${esc(item.title)}" aria-label="Project title">
              <div class="bpmeta">
                <span class="diffbadge diff-${esc(item.difficulty || 'intermediate')}">${esc(item.difficulty || 'intermediate')}</span>
                <span class="timepill">${pct}% checklist done</span>
              </div>
            </div>
            <div class="trackcontrols">
              <select class="statussel status-${esc(item.status || 'idea')}" data-pselect="${idx}:status" aria-label="Project status">
                ${['idea', 'in_progress', 'completed', 'deployed'].map((s) => `<option value="${s}" ${item.status === s ? 'selected' : ''}>${projectStatusLabel(s)}</option>`).join('')}
              </select>
              <select class="statussel" data-pselect="${idx}:difficulty" aria-label="Project difficulty">
                ${['beginner', 'intermediate', 'advanced'].map((d) => `<option value="${d}" ${item.difficulty === d ? 'selected' : ''}>${d[0].toUpperCase() + d.slice(1)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="progressbar" style="margin:0"><span style="width:${pct}%"></span></div>
          <div class="fieldrow">
            <div class="field"><label>Tech stack</label><input data-pfield="${idx}:tech" maxlength="200" value="${esc(item.tech || '')}" placeholder="e.g. Node.js, PostgreSQL, React"></div>
            <div class="field"><label>GitHub repo URL</label><input data-pfield="${idx}:githubUrl" maxlength="200" value="${esc(item.githubUrl || '')}" placeholder="https://github.com/..."></div>
          </div>
          <div class="fieldrow">
            <div class="field"><label>Live demo URL</label><input data-pfield="${idx}:demoUrl" maxlength="200" value="${esc(item.demoUrl || '')}" placeholder="https://..."></div>
            <div class="field"><label>Short summary (problem &amp; impact)</label><input data-pfield="${idx}:summary" maxlength="600" value="${esc(item.summary || '')}" placeholder="What problem does it solve?"></div>
          </div>
          <div class="checkgrid">
            ${BUILD_STEPS.map(([key, label]) => `
              <label class="stepcheck ${checkedSet.has(key) ? 'done' : ''}">
                <input type="checkbox" data-pcheck="${idx}:${key}" ${checkedSet.has(key) ? 'checked' : ''}>
                <span>${esc(label)}</span>
              </label>
            `).join('')}
          </div>
          <div class="field">
            <label>Interview notes &amp; architecture trade-offs</label>
            <textarea data-pfield="${idx}:notes" maxlength="1000" style="min-height:60px" placeholder="Write why you picked your database, how you handled edge cases, and metrics...">${esc(item.notes || '')}</textarea>
          </div>
          <div class="bpactions">
            <button type="button" class="primary sm" data-save-proj="${idx}" ${savingProjectId === item.id ? 'disabled' : ''}>${savingProjectId === item.id ? 'Saving...' : 'Save project'}</button>
            <button type="button" class="secondary sm" data-proj-resume="${idx}">Send to Resume Builder</button>
            <button type="button" class="rmBtn" style="margin-left:auto" data-del-proj="${idx}">Delete</button>
          </div>
        </article>`;
    }).join('')}</div>` : `<div class="emptycard">
      <h3>No projects tracked yet</h3>
      <p>Pick a blueprint from the Idea Library, generate one with the AI Architect, or add your own project.</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button type="button" class="primary sm" data-ptab="library">Browse blueprints</button>
        <button type="button" class="secondary sm" data-ptab="architect">Try AI Architect</button>
      </div>
    </div>`}`;
}

function projectsArchitectView() {
  const bp = aiArchitectResult;
  return `
    <section class="archpanel">
      <div class="editorsechead" style="margin-bottom:6px">
        <h3>✦ AI Project Architect</h3>
        <span class="timepill">Powered by Gemini</span>
      </div>
      <p style="color:var(--muted);font-size:14px;margin:0 0 14px">Describe a problem or interest area and get a custom, placement-ready blueprint with schema, APIs, interview questions, and resume bullets.</p>
      <form id="architectForm" class="formstack" style="margin-top:0">
        <div class="field">
          <label for="archPrompt">Project idea or domain</label>
          <textarea id="archPrompt" maxlength="600" placeholder="e.g. A hostel mess attendance and food-waste analytics app for 500 students..." required>${esc(aiArchitectForm.prompt)}</textarea>
        </div>
        <div class="fieldrow">
          <div class="field">
            <label for="archStack">Preferred tech stack (optional)</label>
            <input id="archStack" maxlength="200" value="${esc(aiArchitectForm.stack)}" placeholder="e.g. React, Node.js, PostgreSQL">
          </div>
          <div class="field">
            <label for="archDiff">Target complexity</label>
            <select id="archDiff">
              <option value="beginner" ${aiArchitectForm.difficulty === 'beginner' ? 'selected' : ''}>Beginner</option>
              <option value="intermediate" ${aiArchitectForm.difficulty === 'intermediate' ? 'selected' : ''}>Intermediate</option>
              <option value="advanced" ${aiArchitectForm.difficulty === 'advanced' ? 'selected' : ''}>Advanced</option>
            </select>
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <button type="submit" class="primary" ${aiArchitectBusy ? 'disabled' : ''}>${aiArchitectBusy ? 'Designing blueprint...' : 'Generate blueprint →'}</button>
          <span style="font-size:12.5px;color:var(--muted)">Uses your target role: <b>${esc(state.targetRole || 'Software Engineer')}</b></span>
        </div>
      </form>
      ${aiArchitectError ? `<div class="autherr">${esc(aiArchitectError)}</div>` : ''}
      ${bp ? `
        <div class="archresult">
          <div class="bptop" style="margin-bottom:6px">
            <span class="bpcat">Generated Blueprint</span>
            <div class="bpmeta">
              <span class="diffbadge diff-${esc(bp.difficulty)}">${esc(bp.difficulty)}</span>
              <span class="timepill">Est. ${esc(bp.estimatedTime)}</span>
            </div>
          </div>
          <h3 style="font-family:Manrope,Arial,sans-serif;font-size:22px;margin:0 0 6px">${esc(bp.title)}</h3>
          <p style="color:#344156;font-size:14px;margin:0 0 12px">${esc(bp.problem)}</p>
          <div class="techrow">${(bp.techStack || []).map((t) => `<span class="techchip">${esc(t)}</span>`).join('')}</div>
          <div class="bpcols bpsection">
            <div><h4>Must-build MVP</h4><ul>${(bp.mvpFeatures || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div><h4>Standout bonus</h4><ul>${(bp.bonusFeatures || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          </div>
          <div class="bpcols bpsection">
            <div><h4>Data model</h4><div class="codeblock">${esc((bp.dataModel || []).join('\n'))}</div></div>
            <div><h4>API endpoints</h4><div class="codeblock">${esc((bp.apiEndpoints || []).join('\n'))}</div></div>
          </div>
          <div class="bpsection"><h4>Interview questions</h4><ul>${(bp.interviewQuestions || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <div class="bpsection"><h4>Resume bullets</h4><ul>${(bp.resumeBullets || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <div class="bpactions" style="margin-top:16px">
            <button type="button" class="primary sm" id="trackArchBtn">+ Track this project</button>
            <button type="button" class="secondary sm" id="resumeArchBtn">Add to Resume Builder</button>
          </div>
        </div>
      ` : ''}
    </section>`;
}

function projectsPage() {
  const totalTracked = trackedProjects.length;
  const shipped = trackedProjects.filter((p) => p.status === 'completed' || p.status === 'deployed').length;
  const avgPct = totalTracked
    ? Math.round(trackedProjects.reduce((sum, p) => sum + buildChecklistPct(p.checklist), 0) / totalTracked)
    : 0;
  const readiness = shipped >= 2 ? 'Ready!' : `${shipped}/2 shipped`;

  return `${pagehead('Project lab', 'Bilkul zero se samjho project kya hota hai aur step-by-step kaise banate hain — phir niche blueprints se start karo.')}
    <div class="plab-intro">
      <section class="plab-what">
        <span class="eyebrow">01 · BASIC SAMAJH</span>
        <h2>Project kya hota hai?</h2>
        <p><strong>Simple bhasha me:</strong> Jo bhi skill seekhi hai (HTML/JS, React, Python, SQL ya AI), usse ek <strong>real working cheez</strong> banana — wahi project hai. Resume me sirf “I know coding” likhne se kaam nahi chalta; live link aur GitHub code dikha ke proof dena padta hai.</p>
        <div class="plab-pillars">
          <div class="plab-pillar">
            <b>Real problem</b>
            <span>Kisi chhoti daily problem ko solve kare — sirf copy-paste clone nahi.</span>
          </div>
          <div class="plab-pillar">
            <b>Proof of work</b>
            <span>GitHub pe code + live demo link ho jise koi bhi khol ke chala sake.</span>
          </div>
          <div class="plab-pillar">
            <b>Interview story</b>
            <span>Kya banaya, kyu banaya aur kahan atke — placements me yahi puchte hain.</span>
          </div>
        </div>
      </section>

      <section class="plab-how">
        <span class="eyebrow">02 · STEP-BY-STEP</span>
        <h2>Project kaise banate hain?</h2>
        <p>Ek hi din me perfect app banane ki zaroorat nahi hai — bas in 6 simple steps ko order me follow karo.</p>
        <div class="plab-howgrid">
          <div class="plab-howstep">
            <b>STEP 01</b>
            <strong>Chhota idea chuno</strong>
            <span>Useful aur simple problem pakdo — jaise Expense Tracker, Notes App, Quiz ya Study Planner.</span>
          </div>
          <div class="plab-howstep">
            <b>STEP 02</b>
            <strong>MVP fix karo</strong>
            <span>Pehle sirf 2–3 main features paper pe likho. Extra fancy features baad me add karna.</span>
          </div>
          <div class="plab-howstep">
            <b>STEP 03</b>
            <strong>Stack decide karo</strong>
            <span>Jo language/tech abhi seekh rahe ho usi me banao — ek saath 4 naye tools mat lo.</span>
          </div>
          <div class="plab-howstep">
            <b>STEP 04</b>
            <strong>Tukdon me build karo</strong>
            <span>Pehle UI, phir logic, phir data save karna. Roz 45–60 min lagao — atakne pe docs dekho.</span>
          </div>
          <div class="plab-howstep">
            <b>STEP 05</b>
            <strong>GitHub + Live deploy</strong>
            <span>Code GitHub pe daalo aur Vercel, Netlify ya Render pe free live link generate karo.</span>
          </div>
          <div class="plab-howstep">
            <b>STEP 06</b>
            <strong>README &amp; Resume</strong>
            <span>Screenshot, tech stack aur live link README me likho, phir resume me 2–3 bullets add karo.</span>
          </div>
        </div>
      </section>
    </div>
    <div class="plabstats">
      <div class="plabstat"><strong>${projectCatalog.length}</strong><span>Curated blueprints</span></div>
      <div class="plabstat"><strong>${totalTracked}</strong><span>Tracked projects</span></div>
      <div class="plabstat"><strong>${avgPct}%</strong><span>Avg build progress</span></div>
      <div class="plabstat"><strong>${esc(readiness)}</strong><span>Placement target (2+)</span></div>
    </div>
    <div class="plabtabs" role="tablist">
      <button type="button" role="tab" data-ptab="library" class="${projectTab === 'library' ? 'active' : ''}">Idea library</button>
      <button type="button" role="tab" data-ptab="tracker" class="${projectTab === 'tracker' ? 'active' : ''}">My projects (${totalTracked})</button>
      <button type="button" role="tab" data-ptab="architect" class="${projectTab === 'architect' ? 'active' : ''}">✦ AI architect</button>
    </div>
    ${projectTab === 'library' ? projectsLibraryView() : projectTab === 'tracker' ? projectsTrackerView() : projectsArchitectView()}`;
}

/* ---------- LOGIN / ACCOUNT ---------- */
function loginPage() {
  const [count, pct] = progress();
  if (!authUser) {
    return `${pagehead('Account & login', 'Sign in to save your roadmap milestones, profile, and resumes across devices.')}
      <div class="authgrid">
        <section class="panel authcard">
          <span class="eyebrow">STUDENT ACCOUNT</span>
          <h2 style="font-family:Manrope,Arial,sans-serif;font-size:26px;letter-spacing:-1px;margin:10px 0 8px">Welcome back</h2>
          <p>Sign in securely using your email and password.</p>
          <button class="googlebtn" id="googleSignInBtn" ${authBusy ? 'disabled' : ''}>
            ${googleSvg}
            <span>${authBusy ? 'Signing in...' : 'Sign in or register'}</span>
          </button>
          ${authError ? `<div class="autherr">${esc(authError)}</div>` : ''}
          <p class="authnote">If you stay signed out, your progress and resume draft stay saved locally in this browser.</p>
        </section>
        <section class="panel authcard">
          <h3>What you unlock</h3>
          <ul class="benefits">
            <li>Save multiple versions of your placement resume in the cloud.</li>
            <li>Keep your 12-milestone learning roadmap synced across devices.</li>
            <li>Personalize Gemini AI study guide answers with your year, role, and skills.</li>
            <li>Private account storage — only you can view or edit your profile and resumes.</li>
          </ul>
        </section>
      </div>`;
  }

  const avatarInner = authUser.photoURL
    ? `<img src="${esc(safeUrl(authUser.photoURL))}" alt="${esc(state.name)}">`
    : esc((state.name.trim()[0] || 'S').toUpperCase());

  return `${pagehead('Account & profile', 'Manage your signed-in student profile and synced placement workspace.')}
    <div class="authgrid">
      <section class="panel authcard">
        <div class="authhero">
          <div class="authavatar">${avatarInner}</div>
          <div>
            <p class="authname">${esc(state.name)}</p>
            <p class="authemail">${esc(authUser.email || '')}</p>
          </div>
        </div>
        <div class="statrow">
          <div class="statbox"><strong>${pct}%</strong><span>Roadmap done</span></div>
          <div class="statbox"><strong>${count}/12</strong><span>Milestones</span></div>
          <div class="statbox"><strong>${savedResumes.length}</strong><span>Saved resumes</span></div>
        </div>
        <div class="heroactions" style="margin-top:16px">
          <button class="primary" data-go="resume">Open resume builder →</button>
          <button class="danger" id="signOutBtn">Sign out</button>
        </div>
      </section>
      <section class="panel authcard">
        <h3>Profile settings</h3>
        <p>Updates save directly to your account.</p>
        <form id="accountProfileForm" class="formstack">
          <div class="field">
            <label for="accName">Full name</label>
            <input id="accName" maxlength="60" value="${esc(state.name)}" required>
          </div>
          <div class="fieldrow">
            <div class="field">
              <label for="accYear">Current year</label>
              <select id="accYear">
                ${[1, 2, 3, 4].map((y) => `<option value="${y}" ${state.year === y ? 'selected' : ''}>${yearLabel(y)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="accRole">Target role</label>
              <input id="accRole" maxlength="80" value="${esc(state.targetRole)}" placeholder="e.g. Software Engineer">
            </div>
          </div>
          <button class="primary" type="submit" style="justify-self:start;margin-top:4px">Save changes</button>
        </form>
      </section>
    </div>`;
}

/* ---------- RESUME BUILDER ---------- */
function splitBullets(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.replace(/^[\s•\-*]+/, '').trim())
    .filter(Boolean);
}

function renderResumePreviewHtml(r) {
  const name = r.fullName || state.name || 'Your Name';
  const contactParts = [];
  if (r.email) contactParts.push(`<span>${esc(r.email)}</span>`);
  if (r.phone) contactParts.push(`<span>${esc(r.phone)}</span>`);
  if (r.location) contactParts.push(`<span>${esc(r.location)}</span>`);
  const ln = safeUrl(r.linkedin);
  if (ln) contactParts.push(`<a href="${esc(ln)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`);
  const gh = safeUrl(r.github);
  if (gh) contactParts.push(`<a href="${esc(gh)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
  const pf = safeUrl(r.portfolio);
  if (pf) contactParts.push(`<a href="${esc(pf)}" target="_blank" rel="noopener noreferrer">Portfolio</a>`);

  const skillsList = Array.isArray(r.skills) ? r.skills.filter(Boolean) : [];
  const skillsHtml = r.template === 'modern'
    ? skillsList.map((s) => `<span class="rskillpill">${esc(s)}</span>`).join('')
    : esc(skillsList.join(' · '));

  const eduItems = (r.education || []).filter((e) => e.school || e.degree);
  const expItems = (r.experience || []).filter((e) => e.role || e.company || e.details);
  const projItems = (r.projects || []).filter((p) => p.name || p.details);
  const achItems = (r.achievements || []).filter(Boolean);

  return `
    <div class="resumesheet ${esc(r.template || 'classic')}" id="resumePreview">
      <div class="rhead">
        <h1>${esc(name)}</h1>
        ${r.headline ? `<div class="rheadline">${esc(r.headline)}</div>` : ''}
        <div class="rcontact">${contactParts.join('') || '<span>Add your email, phone, and links</span>'}</div>
      </div>
      ${r.summary ? `<div class="rsec"><h2>Summary</h2><p class="rsummary">${esc(r.summary)}</p></div>` : ''}
      ${skillsList.length ? `<div class="rsec"><h2>Technical Skills</h2><div class="rskills">${skillsHtml}</div></div>` : ''}
      ${eduItems.length ? `<div class="rsec"><h2>Education</h2>${eduItems.map((e) => `
        <div class="ritem">
          <div class="ritemhead"><strong>${esc(e.school || 'University / College')}</strong><span>${esc(e.year || '')}</span></div>
          <div class="rsub">${esc(e.degree || '')}${e.score ? ` · ${esc(e.score)}` : ''}</div>
        </div>
      `).join('')}</div>` : ''}
      ${expItems.length ? `<div class="rsec"><h2>Experience</h2>${expItems.map((e) => {
        const bullets = splitBullets(e.details);
        return `<div class="ritem">
          <div class="ritemhead"><strong>${esc(e.role || 'Role')}${e.company ? ` · ${esc(e.company)}` : ''}</strong><span>${esc(e.period || '')}</span></div>
          ${bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        </div>`;
      }).join('')}</div>` : ''}
      ${projItems.length ? `<div class="rsec"><h2>Projects</h2>${projItems.map((p) => {
        const bullets = splitBullets(p.details);
        const plink = safeUrl(p.link);
        return `<div class="ritem">
          <div class="ritemhead"><strong>${esc(p.name || 'Project Name')}</strong><span>${esc(p.tech || '')}</span></div>
          ${plink ? `<div class="rsub"><a href="${esc(plink)}" target="_blank" rel="noopener noreferrer">${esc(plink)}</a></div>` : ''}
          ${bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        </div>`;
      }).join('')}</div>` : ''}
      ${achItems.length ? `<div class="rsec"><h2>Achievements &amp; Certifications</h2><ul>${achItems.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>` : ''}
    </div>`;
}

function updateLivePreviewOnly() {
  const host = document.getElementById('resumePreviewHost');
  if (host) host.innerHTML = renderResumePreviewHtml(resumeDraft);
}

function resumePage() {
  const r = resumeDraft;
  const savedStrip = authUser && savedResumes.length
    ? `<div class="savedbar">
        <span style="font-size:12.5px;font-weight:700;color:var(--muted)">Saved:</span>
        ${savedResumes.map((sr) => `
          <span class="savedchip ${sr.id === r.id ? 'active' : ''}">
            <button type="button" style="background:none;color:inherit;font-weight:700;padding:0" data-load-resume="${esc(sr.id)}">${esc(sr.title || 'Untitled')}</button>
            <button type="button" title="Delete resume" data-del-resume="${esc(sr.id)}">×</button>
          </span>
        `).join('')}
      </div>`
    : '';

  const signInBanner = !authUser
    ? `<div class="signinbanner">
        <span>Sign in to save multiple resumes to your account. Your current draft is kept locally in this browser.</span>
        <button class="secondary sm" data-go="login">Sign in</button>
      </div>`
    : '';

  return `${pagehead('Resume builder', 'Create a clean, ATS-friendly one-page resume with live preview, AI polish, and instant PDF export.')}
    ${signInBanner}
    <div class="resumetoolbar">
      <div class="toolbarleft">
        <input class="titleinput" data-rfield="title" maxlength="80" value="${esc(r.title)}" aria-label="Resume title" placeholder="Resume title">
        <div class="templateswitch" role="group" aria-label="Resume template">
          ${['classic', 'modern', 'minimal'].map((t) => `
            <button type="button" data-rtemplate="${t}" class="${r.template === t ? 'active' : ''}">${t[0].toUpperCase() + t.slice(1)}</button>
          `).join('')}
        </div>
      </div>
      <div class="toolbarright">
        <button type="button" class="secondary sm" id="newResumeBtn">+ New</button>
        <button type="button" class="secondary sm" id="printResumeBtn">Download PDF</button>
        <button type="button" class="primary sm" id="saveResumeBtn" ${savingResume ? 'disabled' : ''}>${savingResume ? 'Saving...' : 'Save resume'}</button>
      </div>
    </div>
    ${savedStrip}
    <div class="resumegrid">
      <div class="editorcol">
        <section class="editorsec">
          <div class="editorsechead"><h3>Personal details</h3></div>
          <div class="formstack" style="margin-top:0">
            <div class="fieldrow">
              <div class="field"><label>Full name</label><input data-rfield="fullName" maxlength="80" value="${esc(r.fullName)}" placeholder="Your name"></div>
              <div class="field"><label>Headline / Role</label><input data-rfield="headline" maxlength="120" value="${esc(r.headline)}" placeholder="e.g. Software Engineer"></div>
            </div>
            <div class="fieldrow">
              <div class="field"><label>Email</label><input type="email" data-rfield="email" maxlength="120" value="${esc(r.email)}" placeholder="you@example.com"></div>
              <div class="field"><label>Phone</label><input data-rfield="phone" maxlength="30" value="${esc(r.phone)}" placeholder="+91 98765 43210"></div>
            </div>
            <div class="fieldrow">
              <div class="field"><label>Location</label><input data-rfield="location" maxlength="80" value="${esc(r.location)}" placeholder="City, State"></div>
              <div class="field"><label>GitHub URL</label><input data-rfield="github" maxlength="200" value="${esc(r.github)}" placeholder="https://github.com/username"></div>
            </div>
            <div class="fieldrow">
              <div class="field"><label>LinkedIn URL</label><input data-rfield="linkedin" maxlength="200" value="${esc(r.linkedin)}" placeholder="https://linkedin.com/in/username"></div>
              <div class="field"><label>Portfolio URL</label><input data-rfield="portfolio" maxlength="200" value="${esc(r.portfolio)}" placeholder="https://yoursite.com"></div>
            </div>
          </div>
        </section>

        <section class="editorsec">
          <div class="editorsechead">
            <h3>Professional summary</h3>
            <button type="button" class="aiBtn" data-ai-resume="summary" ${aiResumeBusy ? 'disabled' : ''}>${aiResumeBusy === 'summary' ? 'Writing...' : '✦ Polish with AI'}</button>
          </div>
          <div class="field">
            <textarea data-rfield="summary" maxlength="1200" placeholder="Write 2–3 sentences about your skills, projects, and placement goal...">${esc(r.summary)}</textarea>
          </div>
        </section>

        <section class="editorsec">
          <div class="editorsechead">
            <h3>Skills</h3>
            <button type="button" class="aiBtn" data-ai-resume="skills" ${aiResumeBusy ? 'disabled' : ''}>${aiResumeBusy === 'skills' ? 'Thinking...' : '✦ Suggest with AI'}</button>
          </div>
          <div class="field">
            <label>Comma-separated list (up to 40)</label>
            <textarea id="rSkillsInput" maxlength="800" style="min-height:64px" placeholder="Java, Python, SQL, React, DSA, Git">${esc((r.skills || []).join(', '))}</textarea>
          </div>
        </section>

        <section class="editorsec">
          <div class="editorsechead">
            <h3>Education</h3>
            <button type="button" class="secondary sm" data-radd="education">+ Add</button>
          </div>
          ${(r.education || []).map((ed, i) => `
            <div class="itemcard">
              <div class="itemcardhead"><span>Education #${i + 1}</span><button type="button" class="rmBtn" data-rremove="education:${i}">Remove</button></div>
              <div class="fieldrow">
                <div class="field"><input data-rlist="education:${i}:school" maxlength="120" value="${esc(ed.school)}" placeholder="College / University"></div>
                <div class="field"><input data-rlist="education:${i}:year" maxlength="40" value="${esc(ed.year)}" placeholder="2022 – 2026"></div>
              </div>
              <div class="fieldrow">
                <div class="field"><input data-rlist="education:${i}:degree" maxlength="120" value="${esc(ed.degree)}" placeholder="Degree & branch"></div>
                <div class="field"><input data-rlist="education:${i}:score" maxlength="40" value="${esc(ed.score)}" placeholder="CGPA / %"></div>
              </div>
            </div>
          `).join('') || '<p style="font-size:13px;color:var(--muted)">No education entries added yet.</p>'}
        </section>

        <section class="editorsec">
          <div class="editorsechead">
            <h3>Experience / Internships</h3>
            <button type="button" class="secondary sm" data-radd="experience">+ Add</button>
          </div>
          ${(r.experience || []).map((ex, i) => `
            <div class="itemcard">
              <div class="itemcardhead">
                <span>Experience #${i + 1}</span>
                <div>
                  <button type="button" class="aiBtn" data-ai-bullet="experience:${i}" ${aiResumeBusy ? 'disabled' : ''}>${aiResumeBusy === `experience:${i}` ? 'Polishing...' : '✦ Improve bullets'}</button>
                  <button type="button" class="rmBtn" data-rremove="experience:${i}">Remove</button>
                </div>
              </div>
              <div class="fieldrow">
                <div class="field"><input data-rlist="experience:${i}:role" maxlength="100" value="${esc(ex.role)}" placeholder="Job title / Intern"></div>
                <div class="field"><input data-rlist="experience:${i}:company" maxlength="100" value="${esc(ex.company)}" placeholder="Company"></div>
              </div>
              <div class="field"><input data-rlist="experience:${i}:period" maxlength="50" value="${esc(ex.period)}" placeholder="May 2025 – Jul 2025"></div>
              <div class="field"><textarea data-rlist="experience:${i}:details" maxlength="600" placeholder="One bullet point per line...">${esc(ex.details)}</textarea></div>
            </div>
          `).join('') || '<p style="font-size:13px;color:var(--muted)">No experience added yet. Great for internships or campus roles.</p>'}
        </section>

        <section class="editorsec">
          <div class="editorsechead">
            <h3>Projects</h3>
            <button type="button" class="secondary sm" data-radd="projects">+ Add</button>
          </div>
          ${(r.projects || []).map((p, i) => `
            <div class="itemcard">
              <div class="itemcardhead">
                <span>Project #${i + 1}</span>
                <div>
                  <button type="button" class="aiBtn" data-ai-bullet="projects:${i}" ${aiResumeBusy ? 'disabled' : ''}>${aiResumeBusy === `projects:${i}` ? 'Polishing...' : '✦ Improve bullets'}</button>
                  <button type="button" class="rmBtn" data-rremove="projects:${i}">Remove</button>
                </div>
              </div>
              <div class="fieldrow">
                <div class="field"><input data-rlist="projects:${i}:name" maxlength="100" value="${esc(p.name)}" placeholder="Project name"></div>
                <div class="field"><input data-rlist="projects:${i}:tech" maxlength="120" value="${esc(p.tech)}" placeholder="Tech stack (e.g. Node.js, SQL)"></div>
              </div>
              <div class="field"><input data-rlist="projects:${i}:link" maxlength="200" value="${esc(p.link)}" placeholder="Live demo or GitHub URL"></div>
              <div class="field"><textarea data-rlist="projects:${i}:details" maxlength="600" placeholder="One bullet point per line...">${esc(p.details)}</textarea></div>
            </div>
          `).join('') || '<p style="font-size:13px;color:var(--muted)">Add 2–3 strong projects to stand out in placements.</p>'}
        </section>

        <section class="editorsec">
          <div class="editorsechead"><h3>Achievements &amp; certifications</h3></div>
          <div class="field">
            <label>One item per line (up to 10)</label>
            <textarea id="rAchInput" maxlength="2200" placeholder="Solved 300+ DSA problems on LeetCode&#10;Finalist at Smart India Hackathon 2025">${esc((r.achievements || []).join('\n'))}</textarea>
          </div>
        </section>
      </div>

      <div class="previewcol">
        <div id="resumePreviewHost">${renderResumePreviewHtml(r)}</div>
      </div>
    </div>`;
}

/* ---------- AI STUDY GUIDE (REAL GEMINI BACKEND) ---------- */
function assistantPage() {
  const [count] = progress();
  return `${pagehead('AI study guide', 'Live placement mentor powered by Gemini AI — tailored to your year, progress, and target role.')}
    <section class="panel chat">
      <div class="chathead">
        <div>
          <h3>Study guide</h3>
          <div class="chatmeta">
            <span class="chatdot"></span>
            <span>Personalized for ${esc(state.name)} · ${yearLabel(state.year)} · ${count}/12 milestones${state.targetRole ? ` · ${esc(state.targetRole)}` : ''}</span>
          </div>
        </div>
        ${chatHistory.length ? '<button type="button" class="secondary sm" id="clearChatBtn">Clear chat</button>' : ''}
      </div>
      <div class="chips">
        ${[
          'Make me a 7-day DSA & SQL study plan',
          'How should I prepare for placements in Hinglish?',
          'Suggest 2 strong portfolio project ideas',
          'Review how to improve my engineering resume'
        ].map((x) => `<button type="button" data-prompt="${esc(x)}">${esc(x)}</button>`).join('')}
      </div>
      <div class="chatlog" id="chatlog" aria-live="polite"></div>
      <form id="chatForm">
        <input id="question" placeholder="Ask anything about DSA, SQL, projects, interviews, or study plans..." maxlength="1000" required ${chatBusy ? 'disabled' : ''}>
        <button class="primary" ${chatBusy ? 'disabled' : ''}>${chatBusy ? 'Thinking...' : 'Send →'}</button>
      </form>
    </section>`;
}

function renderChat() {
  const log = document.getElementById('chatlog');
  if (!log) return;
  const welcome = `<div class="bubble">Hi ${esc(state.name)}! I'm your Gemini-powered placement study guide. Ask me anything about DSA, SQL, core CS subjects, project ideas, resumes, or interview prep — in English, Hindi, or Hinglish.</div>`;
  const msgs = chatHistory.map((m) => {
    const cls = m.error ? 'bubble error' : m.role === 'user' ? 'bubble user' : 'bubble';
    return `<div class="${cls}">${esc(m.text)}</div>`;
  }).join('');
  const thinking = chatBusy ? '<div class="bubble thinking">Thinking...</div>' : '';
  log.innerHTML = welcome + msgs + thinking;
  log.scrollTop = log.scrollHeight;
}

async function askStudyGuide(rawQ) {
  const q = String(rawQ || '').trim();
  if (!q || chatBusy) return;

  const [completedCount] = progress();
  const historyForServer = chatHistory
    .filter((m) => !m.error && (m.role === 'user' || m.role === 'model'))
    .slice(-10)
    .map((m) => ({ role: m.role, text: m.text }));

  chatHistory.push({ role: 'user', text: q });
  chatBusy = true;
  render();

  try {
    const res = await fetch('/api/study-guide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: q,
        history: historyForServer,
        studentContext: {
          name: state.name,
          year: state.year,
          completedCount,
          targetRole: state.targetRole || resumeDraft.headline || '',
          skills: (resumeDraft.skills || []).join(', ')
        }
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    chatHistory.push({ role: 'model', text: data.reply || 'No response received.' });
  } catch (error) {
    chatHistory.push({
      role: 'model',
      error: true,
      text: error instanceof Error ? error.message : 'Unable to reach the AI study guide right now.'
    });
  } finally {
    chatBusy = false;
    render();
    const input = document.getElementById('question');
    if (input) input.focus();
  }
}

async function runResumeAi(mode, content, context, onApply) {
  try {
    const res = await fetch('/api/resume-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode,
        content,
        context,
        targetRole: state.targetRole || resumeDraft.headline || 'Software Engineer'
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `AI request failed (${res.status})`);
    onApply(String(data.suggestion || '').trim());
    saveLocalResume();
    showToast('AI suggestion applied to your resume.');
  } catch (err) {
    showToast(err instanceof Error ? err.message : 'AI assist failed.', true);
  } finally {
    aiResumeBusy = '';
    render();
  }
}

function render() {
  let page = location.hash.slice(1) || 'dashboard';
  if (page === 'resources') page = 'dsa';
  current = names[page] ? page : 'dashboard';
  document.getElementById('crumb').textContent = names[current];
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.page === current));

  const views = {
    dashboard,
    roadmap,
    dsa: dsaLabPage,
    subjects: subjectPage,
    projects: projectsPage,
    resume: resumePage,
    assistant: assistantPage,
    login: loginPage
  };
  document.getElementById('main').innerHTML = views[current]();
  document.getElementById('sidebar').classList.remove('open');
  updateTopBar();
  if (current === 'assistant') renderChat();
}

/* ---------- EVENTS ---------- */
document.addEventListener('click', async (e) => {
  if (e.target.closest('.corelinkchip')) return;
  const el = e.target.closest(
    '[data-go],[data-year],[data-resource],[data-prompt],[data-rtemplate],[data-radd],[data-rremove],[data-load-resume],[data-del-resume],[data-ai-resume],[data-ai-bullet],[data-ptab],[data-pcat],[data-open-bp],[data-track-bp],[data-resume-bp],[data-save-proj],[data-proj-resume],[data-del-proj],[data-core-open],[data-role-roadmap],#googleSignInBtn,#signOutBtn,#saveResumeBtn,#newResumeBtn,#printResumeBtn,#clearChatBtn,#resetProjectFiltersBtn,#addCustomProjectBtn,#closeBpBtn,#closeBpFooterBtn,#bpTrackBtn,#bpSendResumeBtn,#trackArchBtn,#resumeArchBtn,#resetDsaChecksBtn,#closeCoreQBtn,#closeCoreQFooterBtn,#openDsaBhaiBtn,#closeDsaBhaiBtn,#closeDsaBhaiFooterBtn,#closeRoleRoadmapBtn,#closeRoleRoadmapFooterBtn,#retryRoleRoadmapBtn'
  );
  if (!el) return;

  if (el.dataset.roleRoadmap) {
    fetchRoleRoadmap(el.dataset.roleRoadmap);
    return;
  }
  if (el.id === 'retryRoleRoadmapBtn' && lastRoleRequested) {
    fetchRoleRoadmap(lastRoleRequested);
    return;
  }
  if (el.id === 'closeRoleRoadmapBtn' || el.id === 'closeRoleRoadmapFooterBtn') {
    document.getElementById('roleRoadmapDialog')?.close();
    return;
  }

  if (el.id === 'openDsaBhaiBtn') {
    openDsaBhaiModal();
    return;
  }
  if (el.id === 'closeDsaBhaiBtn' || el.id === 'closeDsaBhaiFooterBtn') {
    document.getElementById('dsaBhaiDialog')?.close();
    return;
  }

  if (el.dataset.coreOpen) {
    openCoreQuestionsModal(el.dataset.coreOpen);
    return;
  }
  if (el.id === 'closeCoreQBtn' || el.id === 'closeCoreQFooterBtn') {
    document.getElementById('coreQDialog')?.close();
    return;
  }

  if (el.dataset.go) {
    location.hash = el.dataset.go;
    return;
  }
  if (el.dataset.ptab) {
    projectTab = el.dataset.ptab;
    render();
    return;
  }
  if (el.dataset.pcat) {
    projectFilterCat = el.dataset.pcat;
    render();
    return;
  }
  if (el.id === 'resetProjectFiltersBtn') {
    projectFilterCat = 'All';
    projectFilterDiff = 'All';
    projectSearch = '';
    render();
    return;
  }
  if (el.dataset.openBp) {
    const bp = projectCatalog.find((x) => x.id === el.dataset.openBp);
    if (bp) openBlueprintModal(bp);
    return;
  }
  if (el.dataset.trackBp) {
    const bp = projectCatalog.find((x) => x.id === el.dataset.trackBp);
    if (bp) await trackFromBlueprint(bp);
    return;
  }
  if (el.dataset.resumeBp) {
    const bp = projectCatalog.find((x) => x.id === el.dataset.resumeBp);
    if (bp) sendProjectToResume(bp);
    return;
  }
  if (el.id === 'closeBpBtn' || el.id === 'closeBpFooterBtn') {
    document.getElementById('blueprintDialog')?.close();
    return;
  }
  if (el.id === 'bpTrackBtn' && activeBlueprint) {
    document.getElementById('blueprintDialog')?.close();
    await trackFromBlueprint(activeBlueprint);
    return;
  }
  if (el.id === 'bpSendResumeBtn' && activeBlueprint) {
    document.getElementById('blueprintDialog')?.close();
    sendProjectToResume(activeBlueprint);
    return;
  }
  if (el.id === 'trackArchBtn' && aiArchitectResult) {
    await trackFromBlueprint(aiArchitectResult);
    return;
  }
  if (el.id === 'resumeArchBtn' && aiArchitectResult) {
    sendProjectToResume(aiArchitectResult);
    return;
  }
  if (el.id === 'addCustomProjectBtn') {
    const newItem = {
      id: `prj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: 'New Portfolio Project',
      status: 'idea',
      difficulty: 'intermediate',
      tech: '',
      summary: '',
      githubUrl: '',
      demoUrl: '',
      notes: '',
      checklist: []
    };
    trackedProjects.unshift(newItem);
    saveLocalProjects();
    render();
    showToast('Added a new project card — fill in details and save.');
    return;
  }
  if (el.dataset.saveProj !== undefined) {
    const idx = Number(el.dataset.saveProj);
    const item = trackedProjects[idx];
    if (!item) return;
    saveLocalProjects();
    if (!authUser) {
      showToast('Saved locally in this browser. Sign in to sync across devices.');
      return;
    }
    savingProjectId = item.id;
    render();
    try {
      const savedId = await saveUserProject(authUser.uid, item.id, item);
      item.id = savedId;
      saveLocalProjects();
      showToast(`Saved "${item.title}" to your account.`);
    } catch (err) {
      console.error(err);
      showToast('Could not sync project right now.', true);
    } finally {
      savingProjectId = '';
      render();
    }
    return;
  }
  if (el.dataset.projResume !== undefined) {
    const item = trackedProjects[Number(el.dataset.projResume)];
    if (item) sendProjectToResume(item);
    return;
  }
  if (el.dataset.delProj !== undefined) {
    const idx = Number(el.dataset.delProj);
    const item = trackedProjects[idx];
    if (!item) return;
    trackedProjects.splice(idx, 1);
    saveLocalProjects();
    if (authUser && item.id) {
      try { await deleteUserProject(authUser.uid, item.id); } catch (err) { console.error(err); }
    }
    render();
    showToast('Project removed.');
    return;
  }
  if (el.dataset.year) {
    state.year = Number(el.dataset.year);
    saveLocalState();
    render();
    syncProfilePatch({ year: state.year });
    return;
  }
  if (el.dataset.resource !== undefined) {
    location.hash = 'dsa';
    return;
  }
  if (el.id === 'resetDsaChecksBtn') {
    dsaLabChecks = {};
    saveLocalDsaLab();
    render();
    showToast('DSA checklist reset.');
    return;
  }
  if (el.dataset.prompt) {
    askStudyGuide(el.dataset.prompt);
    return;
  }
  if (el.id === 'clearChatBtn') {
    chatHistory = [];
    renderChat();
    return;
  }
  if (el.id === 'googleSignInBtn') {
    authBusy = true;
    authError = '';
    render();
    try {
      await signInWithGoogle();
      showToast('Signed in successfully.');
    } catch (err) {
      authError = err?.code === 'auth/popup-closed-by-user'
        ? 'Sign-in popup was closed before completing.'
        : (err instanceof Error ? err.message : 'Unable to sign in with Google.');
    } finally {
      authBusy = false;
      render();
    }
    return;
  }
  if (el.id === 'signOutBtn') {
    try {
      await signOutUser();
      savedResumes = [];
      showToast('Signed out.');
    } catch {
      showToast('Failed to sign out.', true);
    }
    return;
  }
  if (el.dataset.rtemplate) {
    resumeDraft.template = el.dataset.rtemplate;
    saveLocalResume();
    render();
    return;
  }
  if (el.dataset.radd) {
    const key = el.dataset.radd;
    if (key === 'education' && resumeDraft.education.length < 8) {
      resumeDraft.education.push({ school: '', degree: '', year: '', score: '' });
    } else if (key === 'experience' && resumeDraft.experience.length < 8) {
      resumeDraft.experience.push({ role: '', company: '', period: '', details: '' });
    } else if (key === 'projects' && resumeDraft.projects.length < 8) {
      resumeDraft.projects.push({ name: '', tech: '', link: '', details: '' });
    }
    saveLocalResume();
    render();
    return;
  }
  if (el.dataset.rremove) {
    const [key, idxStr] = el.dataset.rremove.split(':');
    const idx = Number(idxStr);
    if (Array.isArray(resumeDraft[key]) && idx >= 0) {
      resumeDraft[key].splice(idx, 1);
      saveLocalResume();
      render();
    }
    return;
  }
  if (el.id === 'newResumeBtn') {
    resumeDraft = defaultResume();
    resumeDraft.fullName = authUser ? (state.name || '') : '';
    resumeDraft.email = authUser ? (authUser.email || '') : '';
    saveLocalResume();
    render();
    showToast('Started a fresh resume draft.');
    return;
  }
  if (el.id === 'printResumeBtn') {
    window.print();
    return;
  }
  if (el.id === 'saveResumeBtn') {
    if (!authUser) {
      showToast('Sign in first to save your resume to your account.', true);
      location.hash = 'login';
      return;
    }
    savingResume = true;
    render();
    try {
      const savedId = await saveUserResume(authUser.uid, resumeDraft.id, resumeDraft);
      resumeDraft.id = savedId;
      saveLocalResume();
      savedResumes = await listUserResumes(authUser.uid);
      showToast('Resume saved to your account.');
    } catch (err) {
      showToast('Could not save resume right now.', true);
      console.error(err);
    } finally {
      savingResume = false;
      render();
    }
    return;
  }
  if (el.dataset.loadResume) {
    const found = savedResumes.find((sr) => sr.id === el.dataset.loadResume);
    if (found) {
      resumeDraft = { ...defaultResume(), ...found };
      saveLocalResume();
      render();
      showToast(`Loaded "${resumeDraft.title}".`);
    }
    return;
  }
  if (el.dataset.delResume) {
    if (!authUser) return;
    const id = el.dataset.delResume;
    try {
      await deleteUserResume(authUser.uid, id);
      savedResumes = savedResumes.filter((sr) => sr.id !== id);
      if (resumeDraft.id === id) resumeDraft.id = '';
      saveLocalResume();
      render();
      showToast('Resume deleted.');
    } catch (err) {
      showToast('Could not delete resume.', true);
      console.error(err);
    }
    return;
  }
  if (el.dataset.aiResume) {
    const mode = el.dataset.aiResume;
    aiResumeBusy = mode;
    render();
    if (mode === 'summary') {
      await runResumeAi(
        'summary',
        resumeDraft.summary,
        `Skills: ${(resumeDraft.skills || []).join(', ')}. Projects: ${(resumeDraft.projects || []).map((p) => p.name).filter(Boolean).join(', ')}`,
        (text) => { resumeDraft.summary = text.slice(0, 1200); }
      );
    } else if (mode === 'skills') {
      await runResumeAi(
        'skills',
        (resumeDraft.skills || []).join(', '),
        (resumeDraft.projects || []).map((p) => `${p.name} ${p.tech}`).join('; '),
        (text) => {
          resumeDraft.skills = text.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 40);
        }
      );
    }
    return;
  }
  if (el.dataset.aiBullet) {
    const [key, idxStr] = el.dataset.aiBullet.split(':');
    const idx = Number(idxStr);
    const item = resumeDraft[key]?.[idx];
    if (!item) return;
    if (!String(item.details || '').trim() && !String(item.name || item.role || '').trim()) {
      showToast('Add a title or short notes first so AI can polish it.', true);
      return;
    }
    aiResumeBusy = el.dataset.aiBullet;
    render();
    const context = key === 'projects'
      ? `${item.name || ''} (${item.tech || ''})`
      : `${item.role || ''} at ${item.company || ''}`;
    await runResumeAi(
      'bullets',
      item.details || context,
      context,
      (text) => { item.details = text.slice(0, 600); }
    );
  }
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'projectSearchInput') {
    projectSearch = t.value;
    const cursor = t.selectionStart;
    render();
    const next = document.getElementById('projectSearchInput');
    if (next) {
      next.focus();
      try { next.setSelectionRange(cursor, cursor); } catch { /* ignore */ }
    }
    return;
  }
  if (t.id === 'archPrompt') { aiArchitectForm.prompt = t.value; return; }
  if (t.id === 'archStack') { aiArchitectForm.stack = t.value; return; }
  if (t.dataset.pfield) {
    const [idxStr, field] = t.dataset.pfield.split(':');
    const idx = Number(idxStr);
    if (trackedProjects[idx]) {
      trackedProjects[idx][field] = t.value;
      saveLocalProjects();
    }
    return;
  }
  if (t.dataset.rfield) {
    resumeDraft[t.dataset.rfield] = t.value;
    saveLocalResume();
    updateLivePreviewOnly();
    return;
  }
  if (t.id === 'rSkillsInput') {
    resumeDraft.skills = t.value.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 40);
    saveLocalResume();
    updateLivePreviewOnly();
    return;
  }
  if (t.id === 'rAchInput') {
    resumeDraft.achievements = t.value.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 10);
    saveLocalResume();
    updateLivePreviewOnly();
    return;
  }
  if (t.dataset.rlist) {
    const [key, idxStr, field] = t.dataset.rlist.split(':');
    const idx = Number(idxStr);
    if (resumeDraft[key]?.[idx]) {
      resumeDraft[key][idx][field] = t.value;
      saveLocalResume();
      updateLivePreviewOnly();
    }
  }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.dsacheck) {
    dsaLabChecks[t.dataset.dsacheck] = t.checked;
    saveLocalDsaLab();
    render();
    return;
  }
  if (t.id === 'projectDiffSelect') {
    projectFilterDiff = t.value;
    render();
    return;
  }
  if (t.id === 'archDiff') {
    aiArchitectForm.difficulty = t.value;
    return;
  }
  if (t.dataset.pselect) {
    const [idxStr, field] = t.dataset.pselect.split(':');
    const idx = Number(idxStr);
    if (trackedProjects[idx]) {
      trackedProjects[idx][field] = t.value;
      saveLocalProjects();
      render();
    }
    return;
  }
  if (t.dataset.pcheck) {
    const [idxStr, key] = t.dataset.pcheck.split(':');
    const idx = Number(idxStr);
    const item = trackedProjects[idx];
    if (item) {
      const set = new Set(Array.isArray(item.checklist) ? item.checklist : []);
      if (t.checked) set.add(key); else set.delete(key);
      item.checklist = [...set].slice(0, 6);
      saveLocalProjects();
      render();
    }
    return;
  }
  if (t.dataset.check) {
    state.checks[t.dataset.check] = t.checked;
    saveLocalState();
    render();
    syncProfilePatch({ checks: state.checks });
  }
});

document.addEventListener('submit', async (e) => {
  if (e.target.id === 'chatForm') {
    e.preventDefault();
    const input = document.getElementById('question');
    if (input) askStudyGuide(input.value);
    return;
  }
  if (e.target.id === 'architectForm') {
    e.preventDefault();
    const prompt = aiArchitectForm.prompt.trim();
    if (!prompt || aiArchitectBusy) return;
    aiArchitectBusy = true;
    aiArchitectError = '';
    aiArchitectResult = null;
    render();
    try {
      const res = await fetch('/api/project-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          stack: aiArchitectForm.stack.trim(),
          difficulty: aiArchitectForm.difficulty,
          targetRole: state.targetRole || resumeDraft.headline || 'Software Engineer'
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      aiArchitectResult = data.blueprint || null;
      showToast('Custom project blueprint generated.');
    } catch (err) {
      aiArchitectError = err instanceof Error ? err.message : 'Unable to generate blueprint.';
    } finally {
      aiArchitectBusy = false;
      render();
    }
    return;
  }
  if (e.target.id === 'accountProfileForm') {
    e.preventDefault();
    state.name = document.getElementById('accName').value.trim().slice(0, 60) || 'Student';
    state.year = Number(document.getElementById('accYear').value);
    state.targetRole = document.getElementById('accRole').value.trim().slice(0, 80);
    saveLocalState();
    await syncProfilePatch({ name: state.name, year: state.year, targetRole: state.targetRole });
    render();
    showToast('Profile updated.');
  }
});

window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
});

const dialog = document.getElementById('profileDialog');
document.getElementById('profile').onclick = () => {
  document.getElementById('studentName').value = state.name;
  document.getElementById('studentYear').value = state.year;
  document.getElementById('studentRole').value = state.targetRole || '';
  dialog.showModal();
};
document.getElementById('cancelProfile').onclick = () => dialog.close();
document.getElementById('profileForm').onsubmit = async (e) => {
  e.preventDefault();
  state.name = document.getElementById('studentName').value.trim().slice(0, 60) || 'Student';
  state.year = Number(document.getElementById('studentYear').value);
  state.targetRole = document.getElementById('studentRole').value.trim().slice(0, 80);
  saveLocalState();
  dialog.close();
  render();
  await syncProfilePatch({ name: state.name, year: state.year, targetRole: state.targetRole });
};

document.getElementById('menu').onclick = () => document.getElementById('sidebar').classList.toggle('open');

const coreQDialogEl = document.getElementById('coreQDialog');
if (coreQDialogEl) {
  coreQDialogEl.addEventListener('click', (e) => {
    if (e.target === coreQDialogEl) coreQDialogEl.close();
  });
}

const dsaBhaiDialogEl = document.getElementById('dsaBhaiDialog');
if (dsaBhaiDialogEl) {
  dsaBhaiDialogEl.addEventListener('click', (e) => {
    if (e.target === dsaBhaiDialogEl) dsaBhaiDialogEl.close();
  });
}

const roleRoadmapDialogEl = document.getElementById('roleRoadmapDialog');
if (roleRoadmapDialogEl) {
  roleRoadmapDialogEl.addEventListener('click', (e) => {
    if (e.target === roleRoadmapDialogEl) roleRoadmapDialogEl.close();
  });
}

document.addEventListener('submit', (e) => {
  if (e.target && e.target.id === 'customRoleForm') {
    e.preventDefault();
    const input = document.getElementById('customRoleInput');
    const val = (input?.value || '').trim();
    if (!val) {
      showToast('Pehle koi industry role likho (e.g. AI Engineer).', true);
      return;
    }
    fetchRoleRoadmap(val);
  }
});

// Initial render immediately, then attach API Auth state listener
render();

initFirebase()
  .then(() => {
    subscribeAuth(async (user) => {
      authUser = user || null;
      authReady = true;
      if (authUser) {
        try {
          const profile = await loadOrCreateUserProfile(authUser, state);
          if (profile) {
            state.name = profile.name;
            state.year = profile.year;
            state.targetRole = profile.targetRole || '';
            state.checks = milestonesArrayToMap(profile.completedMilestones);
            saveLocalState();
            if (!resumeDraft.fullName) resumeDraft.fullName = profile.name;
            if (!resumeDraft.email) resumeDraft.email = authUser.email || '';
            saveLocalResume();
          }
          savedResumes = await listUserResumes(authUser.uid);
          const remoteProjects = await listUserProjects(authUser.uid);
          if (remoteProjects.length) {
            trackedProjects = remoteProjects;
            saveLocalProjects();
          }
        } catch (err) {
          console.error(err);
          showToast('Signed in, but could not load saved cloud data.', true);
        }
      }
      render();
    });
  })
  .catch((err) => {
    console.error('API initialization failed:', err);
  });
