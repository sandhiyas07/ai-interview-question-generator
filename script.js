/* ==========================================================================
   AI Interview Question Generator — script.js
   All question generation happens locally from a curated question bank.
   No external API calls are made, so no API key is ever needed here.
   ========================================================================== */

/* ------------------------------------------------------------------------
   1. QUESTION BANK
   ------------------------------------------------------------------------
   technicalBank: per role, four questions for each of the four experience
   levels (fresher/beginner/intermediate/advanced), each with an answer tip.

   hrBank: a universal pool of HR questions (experience-independent) —
   these are the questions almost every interview includes regardless of
   the technical role.

   scenarioTemplates: level-tagged templates with {skill} and {role}
   placeholders. These get filled in with whatever the user typed into the
   "skills" field, which is what makes the scenario questions feel
   personalized without needing a real AI model.
   ------------------------------------------------------------------------ */

const technicalBank = {
  "Python Developer": {
    fresher: [
      ["What is Python and what are its key features?", "Mention that it's interpreted, dynamically typed, and readable, then give two or three concrete features such as its standard library or portability."],
      ["What is the difference between a list and a tuple in Python?", "Focus on mutability and syntax: lists use [] and can change, tuples use () and can't. Mention when you'd pick one over the other."],
      ["What are Python's built-in data types?", "List the main categories — numeric, sequence, mapping, set, boolean — and give one quick example of each."],
      ["How do you handle exceptions in Python?", "Walk through try/except/else/finally and stress catching specific exceptions rather than a bare except."]
    ],
    beginner: [
      ["What is the difference between `==` and `is` in Python?", "Explain that `==` checks value equality while `is` checks object identity, and give a short example where the distinction matters."],
      ["Explain list comprehension with an example.", "Describe the [expression for item in iterable if condition] pattern and why it's more readable than an equivalent loop."],
      ["What are *args and **kwargs used for?", "Explain that they let a function accept a variable number of positional and keyword arguments, and give a realistic use case."],
      ["What is the difference between a shallow copy and a deep copy?", "Shallow copy duplicates the outer object but shares nested references; deep copy duplicates everything. Mention the copy module."]
    ],
    intermediate: [
      ["Explain Python's GIL (Global Interpreter Lock) and its impact on multithreading.", "Explain that only one thread executes Python bytecode at a time, so CPU-bound work benefits more from multiprocessing than threading."],
      ["What are decorators and how would you write a custom one?", "Describe them as functions that wrap other functions using the @ syntax, and mention real use cases like logging or authentication checks."],
      ["How does Python manage memory?", "Cover reference counting plus the cyclic garbage collector, and mention the gc module for manual control."],
      ["What's the difference between a generator and a normal function?", "Generators use yield and produce values lazily one at a time, which saves memory versus returning a full list."]
    ],
    advanced: [
      ["How would you optimize a Python application that's running slow in production?", "Profile first with cProfile before guessing, find the real hotspots, then consider caching, async I/O, or moving hot paths to C extensions."],
      ["Explain metaclasses and when you'd use one.", "Describe them as 'classes that create classes' and give a real example like an ORM enforcing a schema pattern automatically."],
      ["How would you design a scalable REST API using Python (e.g. Flask or Django)?", "Talk about statelessness, versioning, pagination, caching, and rate limiting as the core scalability levers."],
      ["Walk through how you'd debug a memory leak in a long-running Python service.", "Mention tools like tracemalloc, checking for circular references, and watching for unbounded caches or unclosed resources."]
    ]
  },
  "Java Developer": {
    fresher: [
      ["What is Java and why is it considered platform-independent?", "Explain the JVM and bytecode: code compiles once and runs anywhere a JVM is available — 'write once, run anywhere'."],
      ["What are the main principles of object-oriented programming?", "Cover encapsulation, inheritance, polymorphism, and abstraction with a one-line definition of each."],
      ["What is the difference between JDK, JRE, and JVM?", "JDK is the full development kit, JRE is the runtime environment, and the JVM is what actually executes the bytecode."],
      ["What is the difference between `==` and `.equals()` in Java?", "`==` compares references while `.equals()` compares content — this matters especially for String comparisons."]
    ],
    beginner: [
      ["What is the difference between an interface and an abstract class?", "Interfaces allow a class to honor multiple contracts; abstract classes can hold shared state and partial implementation."],
      ["Explain method overloading vs method overriding.", "Overloading is same name, different parameters, resolved at compile time; overriding is a subclass replacing a parent method at runtime."],
      ["What is exception handling in Java and how do try-catch-finally work?", "Explain checked vs unchecked exceptions and that finally always runs, even if an exception is thrown."],
      ["What are Java collections, and when would you use a List vs a Set vs a Map?", "List keeps order and duplicates, Set enforces uniqueness, Map stores key-value pairs — pick based on what you need to guarantee."]
    ],
    intermediate: [
      ["Explain how the Java garbage collector works.", "Describe generational collection (young/old generations) and mention that GC tuning becomes relevant for latency-sensitive apps."],
      ["What is multithreading in Java and how do you avoid race conditions?", "Mention synchronized blocks, locks, and concurrent collections, and give an example of a shared-state bug you'd watch for."],
      ["What is the difference between ArrayList and LinkedList?", "ArrayList is backed by an array with fast random access; LinkedList is node-based with faster inserts/removals at the ends."],
      ["Explain the Java Streams API with an example use case.", "Describe functional-style chaining like filter/map/reduce over a collection, and why it can be more readable than manual loops."]
    ],
    advanced: [
      ["How would you design a thread-safe singleton in Java?", "Mention double-checked locking with a volatile field, or the simpler and safer enum singleton pattern."],
      ["How do you diagnose and fix memory leaks in a Java application?", "Talk about heap dumps, profilers like VisualVM, and common culprits like unclosed resources or static references holding objects."],
      ["How would you design a microservice in Java for scalability (e.g. with Spring Boot)?", "Cover statelessness, service discovery, circuit breakers, and asynchronous messaging between services."],
      ["Explain JVM performance tuning — what levers would you pull?", "Discuss heap sizing, choosing a GC algorithm, and accounting for JIT warm-up time in benchmarks."]
    ]
  },
  "Web Developer": {
    fresher: [
      ["What is the difference between HTML, CSS, and JavaScript?", "Summarize it as structure, style, and behavior — each one has a distinct job in building a page."],
      ["What is the box model in CSS?", "Walk through content, padding, border, and margin from the inside out, and mention box-sizing: border-box."],
      ["What is responsive web design?", "Explain flexible layouts and media queries that adapt a page to different screen sizes, and mention a mobile-first approach."],
      ["What is the DOM?", "Describe it as the tree structure the browser builds from HTML that JavaScript can read and modify."]
    ],
    beginner: [
      ["What is the difference between `let`, `const`, and `var` in JavaScript?", "Cover block scope vs function scope and whether reassignment is allowed, and mention hoisting differences."],
      ["Explain Flexbox and when you'd use it over CSS Grid.", "Flexbox is best for one-dimensional layouts (a row or column); Grid handles two-dimensional layouts more naturally."],
      ["What are semantic HTML tags and why do they matter?", "Tags like <nav> or <article> convey meaning, which helps accessibility tools and search engines understand the page."],
      ["How does event delegation work in JavaScript?", "Explain event bubbling and attaching one listener to a parent instead of many listeners on individual children."]
    ],
    intermediate: [
      ["What is the difference between synchronous and asynchronous JavaScript?", "Cover callbacks, promises, and async/await, and briefly describe how the event loop keeps the browser responsive."],
      ["How would you optimize a website's loading performance?", "Mention minifying assets, lazy-loading images, using a CDN, and reducing render-blocking resources."],
      ["What is CORS and why does it matter?", "Explain it as a browser security mechanism restricting cross-origin requests, and how servers opt in via response headers."],
      ["Explain how a framework like React uses a virtual DOM.", "Describe diffing and reconciliation — comparing a virtual tree to minimize real, expensive DOM updates."]
    ],
    advanced: [
      ["How would you architect a large-scale front-end application for maintainability?", "Talk about component structure, a clear state management strategy, and code splitting to keep bundles manageable."],
      ["How do you ensure a website is accessible (WCAG compliant)?", "Mention semantic markup, ARIA attributes only where needed, full keyboard navigation, and sufficient color contrast."],
      ["Explain server-side rendering vs client-side rendering vs static site generation.", "Compare the trade-offs each makes between SEO, initial load performance, and implementation complexity."],
      ["How would you secure a web application against common vulnerabilities like XSS and CSRF?", "Cover sanitizing user input, setting a Content Security Policy, and using anti-CSRF tokens on state-changing requests."]
    ]
  },
  "Data Analyst": {
    fresher: [
      ["What is the difference between structured and unstructured data?", "Structured data fits neatly into rows and columns; unstructured data like free text or images doesn't follow a fixed schema."],
      ["What is the purpose of data cleaning?", "Explain handling missing values, removing duplicates, and fixing inconsistent formats before any analysis is trustworthy."],
      ["What is the difference between a primary key and a foreign key?", "A primary key uniquely identifies a row in its own table; a foreign key references a primary key in another table."],
      ["What chart would you use to show a trend over time?", "A line chart is usually best, with time on the x-axis — explain why that choice makes the trend easy to read."]
    ],
    beginner: [
      ["How would you find duplicate records in a table using SQL?", "Describe grouping by the relevant columns and using HAVING COUNT(*) > 1 to surface the duplicates."],
      ["What is the difference between INNER, LEFT, RIGHT, and FULL JOIN?", "Explain which rows are kept from each side of the join, especially what happens to unmatched rows."],
      ["How do you handle missing data in a dataset?", "Mention imputation, deletion, or flagging as options, and note that the right choice depends on why the data is missing."],
      ["What is the difference between correlation and causation?", "Stress that correlation doesn't imply causation, and mention confounding variables as a reason why."]
    ],
    intermediate: [
      ["How would you design a dashboard for a non-technical stakeholder?", "Focus on a small number of key metrics, avoid clutter, and design it to tell a clear story at a glance."],
      ["What is the difference between a window function and a GROUP BY in SQL?", "Window functions let you aggregate while still keeping row-level detail, unlike GROUP BY which collapses rows."],
      ["How do you detect and handle outliers in a dataset?", "Mention the IQR method or z-scores, and stress that removing an outlier should be a judgment call, not automatic."],
      ["What is A/B testing and how would you evaluate statistical significance?", "Cover p-values, sample size, and confidence intervals, and how you'd decide if a result is meaningful, not just noise."]
    ],
    advanced: [
      ["How would you design an ETL pipeline for a growing dataset?", "Talk about incremental loads, validation checks at each stage, and using an orchestration tool to manage dependencies."],
      ["Walk through how you'd investigate a sudden drop in a key business metric.", "Start by checking for a data pipeline issue before assuming it's a real trend, then segment the data to isolate the cause."],
      ["How do you balance statistical rigor with business urgency when delivering insights?", "Explain communicating confidence levels clearly and running quick sanity checks before committing to a full analysis."],
      ["How would you present a data-driven recommendation that contradicts stakeholder expectations?", "Lead with the data, acknowledge their original view respectfully, and propose a small test to validate the disagreement."]
    ]
  },
  "AI/ML Engineer": {
    fresher: [
      ["What is the difference between supervised and unsupervised learning?", "Supervised learning uses labeled data; unsupervised learning finds structure in unlabeled data. Give one algorithm example for each."],
      ["What is overfitting and how can you prevent it?", "Explain a model memorizing noise instead of learning patterns, and mention regularization, more data, or cross-validation as fixes."],
      ["What is a training/validation/test split and why do we need it?", "Explain that separating these sets prevents data leakage and gives an honest measure of how the model generalizes."],
      ["What is the difference between classification and regression?", "Classification predicts discrete categories; regression predicts a continuous value — give one example task for each."]
    ],
    beginner: [
      ["Explain how gradient descent works.", "Describe iteratively adjusting model weights to reduce the loss function, and mention the role of the learning rate."],
      ["What is a confusion matrix and what does it tell you?", "Walk through true/false positives and negatives, and how precision and recall trade off against each other."],
      ["What is feature engineering and why does it matter?", "Explain transforming raw data into inputs that actually help a model learn, sometimes more impactful than the algorithm choice."],
      ["What's the difference between bagging and boosting?", "Bagging trains models in parallel on random subsets; boosting trains them sequentially, each correcting the last one's errors."]
    ],
    intermediate: [
      ["How would you handle an imbalanced dataset?", "Mention resampling techniques, class weighting, and using metrics like F1 or AUC instead of plain accuracy."],
      ["Explain the bias-variance tradeoff.", "Describe the balance between a model that's too simple (underfits) and one that's too complex (overfits)."],
      ["How would you deploy a machine learning model to production?", "Talk about containerizing the model, exposing it through an API, and monitoring for performance and data drift."],
      ["What is transfer learning and when would you use it?", "Explain reusing a pretrained model as a starting point, especially valuable when you have limited labeled data."]
    ],
    advanced: [
      ["How would you design a system to detect model drift in production?", "Mention monitoring input and output distributions over time, setting alert thresholds, and defining retraining triggers."],
      ["Explain the trade-offs between model interpretability and performance.", "Compare simpler, explainable models against black-box models, and mention tools like SHAP or LIME to bridge the gap."],
      ["How would you scale training for a very large dataset that doesn't fit in memory?", "Cover distributed training, data sharding, and techniques like mixed-precision training."],
      ["Walk through how you'd design an end-to-end MLOps pipeline.", "Mention versioning data and models, CI/CD adapted for ML, and automated retraining and monitoring."]
    ]
  },
  "Software Developer": {
    fresher: [
      ["What is the difference between a compiler and an interpreter?", "A compiler translates all the code up front; an interpreter executes it line by line. Mention how this affects speed and debugging."],
      ["What is version control and why is Git important?", "Explain tracking changes over time, enabling collaboration, and the role branching plays in isolating work safely."],
      ["What are the four pillars of object-oriented programming?", "List encapsulation, inheritance, polymorphism, and abstraction with a one-line definition of each."],
      ["What is the difference between a stack and a queue?", "Stack is LIFO, queue is FIFO — give a simple real-world example of when each is the natural fit."]
    ],
    beginner: [
      ["What is Big O notation and why does it matter?", "Explain that it describes how an algorithm's time or space scales with input size, with a quick O(n) vs O(n²) comparison."],
      ["Explain the difference between REST and SOAP APIs.", "REST is lightweight and typically JSON-based; SOAP is a stricter, XML-based protocol with built-in standards."],
      ["What is unit testing and why is it important?", "Explain that it catches bugs early and gives you the confidence to refactor code without breaking things."],
      ["What is the difference between SQL and NoSQL databases?", "SQL databases are structured and relational; NoSQL is more flexible with schema — explain when each fits better."]
    ],
    intermediate: [
      ["How do you approach debugging a production issue you can't reproduce locally?", "Mention leaning on logs, monitoring dashboards, and feature flags to isolate the conditions that trigger the bug."],
      ["Explain the SOLID principles briefly.", "Give a one-line summary of each principle and connect them back to writing maintainable, testable code."],
      ["What is the difference between synchronous and asynchronous programming?", "Explain blocking vs non-blocking execution, and how event loops or callbacks let a program stay responsive."],
      ["How would you design a caching strategy for a high-traffic application?", "Cover cache invalidation, setting a sensible TTL, and choosing between in-memory and distributed caching."]
    ],
    advanced: [
      ["How would you design a system to handle millions of concurrent users?", "Talk about load balancing, horizontal scaling, caching layers, and moving heavy work to asynchronous processing."],
      ["Walk through your approach to conducting a code review.", "Focus on correctness, readability, and test coverage, and stress giving feedback that's constructive, not just critical."],
      ["How do you balance technical debt against delivering features on time?", "Explain communicating trade-offs clearly to stakeholders and protecting dedicated time to pay debt down."],
      ["Describe how you'd design a fault-tolerant distributed system.", "Cover redundancy, retries with backoff, graceful degradation under partial failure, and thorough monitoring."]
    ]
  }
};

const hrBank = [
  ["Tell me about yourself.", "Give a brief walkthrough of your background, key skills, and what you're looking for next — keep it under two minutes and relevant to the role."],
  ["Why do you want to work with our company?", "Research the company beforehand and mention specific values, products, or projects that genuinely resonate with you."],
  ["What are your greatest strengths?", "Pick two or three strengths relevant to the role and back each one with a quick, concrete example."],
  ["What is your biggest weakness?", "Choose a real weakness and describe the concrete steps you're actively taking to improve it."],
  ["Where do you see yourself in five years?", "Show ambition that aligns with a realistic growth path at this company, not a generic answer."],
  ["Why are you leaving your current job, or why do you want to switch roles?", "Stay positive and focus on the growth you're seeking rather than criticizing a previous employer."],
  ["Describe a time you faced conflict with a coworker and how you resolved it.", "Use the STAR method — Situation, Task, Action, Result — to keep the story structured and concrete."],
  ["How do you handle pressure or tight deadlines?", "Give a specific example along with the coping strategy you used, such as prioritization or clear communication."],
  ["What motivates you at work?", "Connect your motivation directly to the type of work this specific role involves."],
  ["How do you handle constructive criticism?", "Show openness to feedback and share an example of feedback that genuinely improved your work."],
  ["Describe a situation where you failed and what you learned from it.", "Own the mistake honestly, then focus most of the answer on the lesson and how you applied it afterward."],
  ["How do you prioritize tasks when you have multiple deadlines?", "Mention a concrete system, like an urgency/impact matrix or a task tool, and give a real example."],
  ["What are your salary expectations?", "Share a researched range and mention some flexibility depending on the full compensation package."],
  ["Do you prefer working independently or as part of a team?", "Show adaptability and back it up with an example of succeeding in both settings."],
  ["Do you have any questions for us?", "Always ask something — about team structure, growth opportunities, or what happens next in the process."]
];

const scenarioTemplates = {
  fresher: [
    ["You're given your first task involving {skill} at {role}, but the requirements are unclear. How would you approach it?", "Ask clarifying questions early, restate your understanding back to whoever assigned it, and start with a small proof of concept before committing to a full solution."],
    ["You made a small mistake in your work involving {skill} and only noticed after submitting it. What would you do?", "Own the mistake immediately, inform your manager or reviewer, and come with a proposed fix rather than waiting to be caught."],
    ["A senior teammate gives you feedback on your {skill} work that you don't fully understand. How do you respond?", "Ask specific follow-up questions, thank them for the feedback, and confirm your understanding by restating it in your own words."]
  ],
  beginner: [
    ["You're assigned a {skill} task with a deadline you're not confident you can meet. What do you do?", "Flag the risk early with a realistic estimate, and propose options like reducing scope or asking for help rather than staying silent."],
    ["You find a bug in code involving {skill} that isn't part of your assigned task. What's your next step?", "Document it clearly and report it to the right owner, and only fix it yourself if it's quick and genuinely low-risk."],
    ["Your teammate disagrees with your approach to a {skill} problem. How do you handle it?", "Listen carefully to their reasoning, compare the trade-offs objectively, and be willing to adjust if their approach is genuinely better."]
  ],
  intermediate: [
    ["You discover a critical issue related to {skill} in production right before a major release. What steps do you take?", "Assess the impact and urgency first, communicate to stakeholders immediately, then decide between a hotfix, a rollback, or delaying the release."],
    ["You're asked to take on a {skill} task outside your comfort zone with a tight deadline. How do you approach it?", "Break the problem into smaller pieces, identify what you already know versus what you need to learn, and set checkpoints to validate progress early."],
    ["Two stakeholders want different things from a {role} deliverable involving {skill}. How do you resolve it?", "Understand each stakeholder's underlying goal, look for a solution that satisfies both, and escalate for a decision if the trade-offs truly can't be reconciled."]
  ],
  advanced: [
    ["You're leading a project that depends heavily on {skill}, and a teammate proposes a fundamentally different approach. How do you decide?", "Evaluate both approaches against concrete criteria like cost, risk, timeline, and scalability, involve the team in the decision, and document the reasoning."],
    ["A project using {skill} is falling behind schedule and team morale is dropping. What do you do as the lead?", "Diagnose the root cause — scope creep, blockers, or unclear ownership — re-prioritize ruthlessly, and communicate transparently with stakeholders about the revised plan."],
    ["You need to convince leadership to invest in improving {skill}-related infrastructure with no immediate visible ROI. How do you make the case?", "Translate the technical risk into business terms like the cost of downtime or lost velocity, and propose a phased plan with measurable milestones."]
  ]
};

const LEVELS = ["fresher", "beginner", "intermediate", "advanced"];

// How many technical / HR / scenario questions to pull for each total count.
const COUNT_SPLITS = {
  5:  { technical: 3, hr: 1, scenario: 1 },
  10: { technical: 5, hr: 3, scenario: 2 },
  15: { technical: 7, hr: 5, scenario: 3 },
  20: { technical: 10, hr: 6, scenario: 4 }
};

/* ------------------------------------------------------------------------
   2. GENERATION LOGIC
   ------------------------------------------------------------------------ */

/** Fisher-Yates shuffle — returns a new shuffled copy, doesn't mutate input. */
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Pulls `needed` technical questions for a role, preferring the chosen
 *  level first and filling any remainder from the role's other levels. */
function pickTechnicalQuestions(role, level, needed) {
  const bank = technicalBank[role] || technicalBank["Software Developer"];
  const primary = shuffle(bank[level] || []);
  const otherLevels = LEVELS.filter(l => l !== level);
  let pool = [...primary];

  otherLevels.forEach(l => {
    pool = pool.concat(shuffle(bank[l] || []));
  });

  return pool.slice(0, needed).map(([question, tip]) => ({ question, tip, category: "technical" }));
}

/** Samples `needed` HR questions from the universal pool. */
function pickHRQuestions(needed) {
  return shuffle(hrBank).slice(0, needed).map(([question, tip]) => ({ question, tip, category: "hr" }));
}

/** Builds `needed` scenario questions from level-tagged templates, filling
 *  in {skill} and {role} placeholders. Cycles through multiple skills
 *  (if the user entered more than one) so the deck feels varied. */
function pickScenarioQuestions(role, skills, level, needed) {
  const primary = scenarioTemplates[level] || [];
  const otherLevels = LEVELS.filter(l => l !== level);
  let pool = [...primary];
  otherLevels.forEach(l => { pool = pool.concat(scenarioTemplates[l] || []); });
  pool = shuffle(pool).slice(0, needed);

  const skillList = skills.length ? skills : [`your core ${role.toLowerCase()} skills`];

  return pool.map(([template, tip], i) => {
    const skill = skillList[i % skillList.length];
    const question = template.replaceAll("{skill}", skill).replaceAll("{role}", role);
    return { question, tip, category: "scenario" };
  });
}

/**
 * Main entry point: builds the full question deck for the given inputs.
 * @returns {Array<{id:number, category:string, question:string, tip:string}>}
 */
function generateQuestionDeck({ role, skills, level, count }) {
  // Levels are displayed capitalized ("Fresher") in the UI but stored in
  // lowercase in the question bank ("fresher") — normalize here.
  const levelKey = level.toLowerCase();
  const split = COUNT_SPLITS[count];
  const technical = pickTechnicalQuestions(role, levelKey, split.technical);
  const hr = pickHRQuestions(split.hr);
  const scenario = pickScenarioQuestions(role, skills, levelKey, split.scenario);

  // Interleave categories a little instead of grouping them in three big
  // blocks, so the deck feels naturally mixed like a real interview.
  const combined = [];
  const queues = { technical: [...technical], hr: [...hr], scenario: [...scenario] };
  const order = ["technical", "technical", "hr", "technical", "scenario"];
  let orderIndex = 0;

  while (queues.technical.length || queues.hr.length || queues.scenario.length) {
    let cat = order[orderIndex % order.length];
    orderIndex++;
    if (!queues[cat].length) {
      cat = ["technical", "hr", "scenario"].find(c => queues[c].length);
    }
    combined.push(queues[cat].shift());
  }

  return combined.map((q, i) => ({ id: i + 1, ...q }));
}

/* ------------------------------------------------------------------------
   3. UI STATE + DOM REFERENCES
   ------------------------------------------------------------------------ */

const state = {
  role: "",
  skills: [],
  level: "",
  count: null,
  deck: [],
  activeFilter: "all"
};

const els = {
  form: document.getElementById("generatorForm"),
  jobRole: document.getElementById("jobRole"),
  skills: document.getElementById("skills"),
  experienceGroup: document.getElementById("experienceGroup"),
  countGroup: document.getElementById("countGroup"),
  formError: document.getElementById("formError"),
  generateBtn: document.getElementById("generateBtn"),
  resetBtn: document.getElementById("resetBtn"),
  loadingState: document.getElementById("loadingState"),
  emptyState: document.getElementById("emptyState"),
  questionList: document.getElementById("questionList"),
  questionCounter: document.getElementById("questionCounter"),
  resultsActions: document.getElementById("resultsActions"),
  regenerateBtn: document.getElementById("regenerateBtn"),
  downloadBtn: document.getElementById("downloadBtn"),
  categoryTabs: document.getElementById("categoryTabs"),
  toast: document.getElementById("toast")
};

const CATEGORY_LABELS = { technical: "Technical", hr: "HR", scenario: "Scenario" };

/* ------------------------------------------------------------------------
   4. SEGMENTED BUTTON GROUPS (experience level / question count)
   ------------------------------------------------------------------------ */

function wireSegmentedGroup(container, onSelect) {
  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".segmented__btn");
    if (!btn) return;
    [...container.children].forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    onSelect(btn.dataset.value);
  });
}

wireSegmentedGroup(els.experienceGroup, (value) => { state.level = value; clearError(); });
wireSegmentedGroup(els.countGroup, (value) => { state.count = Number(value); clearError(); });

function clearError() {
  els.formError.hidden = true;
  els.formError.textContent = "";
}

function showError(message) {
  els.formError.textContent = message;
  els.formError.hidden = false;
}

/* ------------------------------------------------------------------------
   5. FORM SUBMIT — validate, "load", then render
   ------------------------------------------------------------------------ */

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearError();

  const role = els.jobRole.value;
  const level = state.level;
  const count = state.count;
  const skills = els.skills.value
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

  if (!role) { showError("Please select a job role."); return; }
  if (!level) { showError("Please select an experience level."); return; }
  if (!count) { showError("Please select how many questions you'd like."); return; }

  state.role = role;
  state.skills = skills;
  state.level = level;
  state.count = count;

  runGeneration();
});

function runGeneration() {
  els.emptyState.hidden = true;
  els.questionList.hidden = true;
  els.categoryTabs.hidden = true;
  els.resultsActions.hidden = true;
  els.loadingState.hidden = false;

  els.generateBtn.disabled = true;
  els.generateBtn.querySelector(".btn__label").textContent = "Generating…";

  // Simulate a short "thinking" delay so the loading animation is visible —
  // in a real AI-backed version this is where the API call would happen.
  setTimeout(() => {
    state.deck = generateQuestionDeck({
      role: state.role,
      skills: state.skills,
      level: state.level,
      count: state.count
    });
    state.activeFilter = "all";
    [...els.categoryTabs.children].forEach(b => b.classList.remove("is-active"));
    els.categoryTabs.querySelector('[data-filter="all"]').classList.add("is-active");

    els.loadingState.hidden = true;
    els.categoryTabs.hidden = false;
    els.resultsActions.hidden = false;
    renderDeck();

    els.generateBtn.disabled = false;
    els.generateBtn.querySelector(".btn__label").textContent = "Generate questions";
  }, 700);
}

/* ------------------------------------------------------------------------
   6. RENDERING QUESTION CARDS
   ------------------------------------------------------------------------ */

function renderDeck() {
  const filtered = state.activeFilter === "all"
    ? state.deck
    : state.deck.filter(q => q.category === state.activeFilter);

  els.questionList.innerHTML = "";

  filtered.forEach(q => {
    els.questionList.appendChild(buildCard(q));
  });

  els.questionList.hidden = false;
  updateCounter(filtered.length);
}

function buildCard(q) {
  const card = document.createElement("article");
  card.className = `q-card q-card--${q.category}`;
  card.dataset.id = q.id;

  card.innerHTML = `
    <div class="q-card__meta">
      <span class="q-card__number">Q${String(q.id).padStart(2, "0")}</span>
      <span class="q-card__tag">${CATEGORY_LABELS[q.category]}</span>
    </div>
    <p class="q-card__question">${escapeHTML(q.question)}</p>
    <div class="q-card__answer">
      <span class="q-card__answer-label">Answer tip</span>
      ${escapeHTML(q.tip)}
    </div>
    <div class="q-card__actions">
      <button type="button" class="q-card__action" data-action="toggle-tip">Show answer tip</button>
      <button type="button" class="q-card__action" data-action="copy">Copy</button>
    </div>
  `;

  const answerEl = card.querySelector(".q-card__answer");
  const toggleBtn = card.querySelector('[data-action="toggle-tip"]');
  const copyBtn = card.querySelector('[data-action="copy"]');

  toggleBtn.addEventListener("click", () => {
    const isVisible = answerEl.classList.toggle("is-visible");
    toggleBtn.textContent = isVisible ? "Hide answer tip" : "Show answer tip";
  });

  copyBtn.addEventListener("click", () => {
    const text = `Q: ${q.question}\nA: ${q.tip}`;
    copyToClipboard(text);
  });

  return card;
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function updateCounter(shownCount) {
  const total = state.deck.length;
  if (state.activeFilter === "all") {
    els.questionCounter.textContent = `${total} question${total !== 1 ? "s" : ""} generated · ${state.role} · ${state.level}`;
  } else {
    els.questionCounter.textContent = `Showing ${shownCount} of ${total} questions · filtered by ${CATEGORY_LABELS[state.activeFilter]}`;
  }
}

/* ------------------------------------------------------------------------
   7. CATEGORY FILTER TABS
   ------------------------------------------------------------------------ */

els.categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tabs__btn");
  if (!btn) return;
  [...els.categoryTabs.children].forEach(b => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  state.activeFilter = btn.dataset.filter;
  renderDeck();
});

/* ------------------------------------------------------------------------
   8. REGENERATE / DOWNLOAD / RESET
   ------------------------------------------------------------------------ */

els.regenerateBtn.addEventListener("click", () => {
  if (!state.role) return;
  runGeneration();
});

els.downloadBtn.addEventListener("click", () => {
  if (!state.deck.length) return;

  const lines = [
    "AI INTERVIEW QUESTION GENERATOR",
    `Role: ${state.role}`,
    `Skills: ${state.skills.length ? state.skills.join(", ") : "—"}`,
    `Experience level: ${state.level}`,
    `Total questions: ${state.deck.length}`,
    "-".repeat(48),
    ""
  ];

  state.deck.forEach(q => {
    lines.push(`Q${String(q.id).padStart(2, "0")} [${CATEGORY_LABELS[q.category]}]`);
    lines.push(q.question);
    lines.push(`Answer tip: ${q.tip}`);
    lines.push("");
  });

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `interview-questions-${state.role.replace(/\s+/g, "-").toLowerCase()}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  showToast("Downloaded as .txt");
});

els.resetBtn.addEventListener("click", () => {
  els.form.reset();
  [...els.experienceGroup.children].forEach(b => b.classList.remove("is-active"));
  [...els.countGroup.children].forEach(b => b.classList.remove("is-active"));

  state.role = "";
  state.skills = [];
  state.level = "";
  state.count = null;
  state.deck = [];
  state.activeFilter = "all";

  clearError();
  els.loadingState.hidden = true;
  els.questionList.hidden = true;
  els.questionList.innerHTML = "";
  els.categoryTabs.hidden = true;
  els.resultsActions.hidden = true;
  els.emptyState.hidden = false;
  els.questionCounter.textContent = "No questions generated yet";
});

/* ------------------------------------------------------------------------
   9. CLIPBOARD + TOAST
   ------------------------------------------------------------------------ */

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast("Copied to clipboard"))
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  // Fallback for browsers/contexts where the async Clipboard API is blocked
  // (e.g. some file:// setups) — uses a hidden textarea + execCommand.
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast("Copied to clipboard");
  } catch {
    showToast("Couldn't copy — please copy manually");
  }
  textarea.remove();
}

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2200);
}

/* ------------------------------------------------------------------------
   10. HERO TERMINAL TYPING EFFECT (decorative, respects reduced motion)
   ------------------------------------------------------------------------ */

(function typingHero() {
  const el = document.getElementById("typingText");
  if (!el) return;

  const samples = [
    "Tell me about a challenging project you shipped.",
    "How would you scale this system to 1M users?",
    "Walk me through your biggest technical mistake.",
    "Why do you want to join our team?"
  ];

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    el.textContent = samples[0];
    return;
  }

  let sampleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = samples[sampleIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        sampleIndex = (sampleIndex + 1) % samples.length;
      }
    }
    setTimeout(tick, deleting ? 25 : 45);
  }

  tick();
})();
