const questions = [
  {
    q: "What type of service/requirements do you need?",
    hint: "Choose the option that matches your project goals.",
    options: [
      {label: "UI/UX & Interactive Design", sub: "User journeys, prototypes, and high-fidelity layouts"},
      {label: "Frontend Web Development", sub: "Responsive websites, animations, React implementations"},
      {label: "Full-Stack Custom Application", sub: "Frontend design + database integration + back-end backend APIs"},
      {label: "Product Research & Strategy", sub: "User audits, conversion testing, wireframes, and maps"}
    ]
  },
  {
    q: "What is your target launch timeline?",
    hint: "Pick a realistic time frame for the launch.",
    options: [
      {label: "Urgent (Under 2 weeks)", sub: "Fast-tracked MVP focusing on core features"},
      {label: "Standard (3 to 6 weeks)", sub: "Full cycle design, development, and thorough review"},
      {label: "Strategic (2+ months)", sub: "Continuous research-led design, system architecture, and deep product testing"},
      {label: "Flexible timeline", sub: "Phased deliverables built around continuous feedback"}
    ]
  }
];

const results = [
  {
    tag: "UI/UX & Product Design",
    title: "High-Fidelity UI/UX & Interactive Design Package",
    desc: "We will begin with wireframes, conduct 1-on-1 user flow reviews, build a state-of-the-art interactive Figma prototype, and establish custom CSS variables or design tokens. You will receive completely interactive prototypes ready for dev handoff."
  },
  {
    tag: "Frontend Development",
    title: "Premium Responsive Frontend Integration",
    desc: "We will build a high-performance, fast-loading, responsive frontend system using clean modular HTML/CSS, React, or modern vanilla JS components. Expect fluid micro-animations, perfect accessibility (ARIA specs), and clean SEO structure."
  },
  {
    tag: "Full-Stack Web App",
    title: "Full-Stack Custom App Development",
    desc: "A comprehensive custom product package from zero to deploy. We design the backend schema, set up a secure API layer, integrate Supabase/PostgreSQL for persistent data storage, and build out user auth with a stunning premium dashboard."
  },
  {
    tag: "Product Strategy & Consulting",
    title: "Product Audit, Research & Conversion Sprint",
    desc: "A data-driven deep dive. We will map your conversion funnel, identify user experience friction points, run usability tests, and design a customized zero-friction onboarding flow to maximize signups and customer retention."
  }
];

let current = 0, answers = [];

function startQuiz(){
  current = 0; answers = [];
  document.getElementById('quiz-box').style.display = 'block';
  document.getElementById('quiz-result').style.display = 'none';
  renderQuestion();
}

function renderQuestion(){
  const q = questions[current];
  const pct = Math.round((current / questions.length) * 100);
  document.getElementById('quiz-bar').style.width = pct + '%';
  const html = `
    <div class="quiz-step-label"><span>STEP ${current+1} OF ${questions.length}</span><span>${pct}% complete</span></div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-hint">${q.hint}</div>
    <div class="quiz-options" id="options">
      ${q.options.map((o,i)=>`
        <label class="quiz-option" id="opt-${i}">
          <input type="radio" name="q${current}" value="${i}" onchange="selectOption(${i})">
          <div><span class="quiz-option-label">${o.label}</span><span class="quiz-option-sub">${o.sub}</span></div>
        </label>
      `).join('')}
    </div>
  `;
  document.getElementById('quiz-content').innerHTML = html;
  const btn = document.getElementById('quiz-next-btn');
  btn.classList.remove('active');
  btn.textContent = current < questions.length - 1 ? 'Next Question →' : 'Get My Quote & Roadmap →';
  btn.onclick = nextQuestion;
}

function selectOption(i){
  document.querySelectorAll('.quiz-option').forEach(el => el.classList.remove('selected'));
  document.getElementById('opt-'+i).classList.add('selected');
  document.getElementById('quiz-next-btn').classList.add('active');
  answers[current] = i;
}

function nextQuestion(){
  if(answers[current] === undefined) return;
  if(current < questions.length - 1){
    current++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult(){
  document.getElementById('quiz-bar').style.width = '100%';
  setTimeout(()=>{
    document.getElementById('quiz-box').style.display = 'none';
    
    // answers[0] selects the core package (0 to 3)
    const packageIdx = answers[0] % results.length;
    // answers[1] timeline dictates a modification note
    const timelineIdx = answers[1];
    
    const baseResult = results[packageIdx];
    
    let timelineNote = "";
    if (timelineIdx === 0) {
      timelineNote = " [EXPRESS ACTION REQUIRED]: Given your urgent launch timeline, we will prioritize a fast-tracked prototype containing key user actions in under 2 weeks.";
    } else if (timelineIdx === 1) {
      timelineNote = " [STANDARD ROADMAP]: Structured timeline over 3 to 6 weeks to ensure premium polish, comprehensive layouts, and rigorous browser styling checks.";
    } else if (timelineIdx === 2) {
      timelineNote = " [STRATEGIC ROADMAP]: Continuous research and deep token systems designed over 2+ months for ultimate reliability and scale.";
    } else {
      timelineNote = " [FLEXIBLE ROADMAP]: Phased sprints prioritizing features and adapting iteratively based on continuous feedback loop.";
    }

    document.getElementById('result-tag').textContent = baseResult.tag;
    document.getElementById('result-title').textContent = baseResult.title;
    document.getElementById('result-desc').textContent = baseResult.desc + timelineNote;
    document.getElementById('quiz-result').style.display = 'block';
  }, 300);
}

startQuiz();

// --- TYPING ANIMATION ---
document.addEventListener("DOMContentLoaded", () => {
  const line1 = document.getElementById("line1");
  const line2 = document.getElementById("line2");
  const line3 = document.getElementById("line3");
  
  if(!line1) return; // Exit if not on the page

  const text1 = "LET'S BUILD";
  const text2 = "YOUR NEXT";
  const text3 = "IDEAS";

  function typeText(element, text, speed, callback) {
    let i = 0;
    function typeWriter() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      } else if (callback) {
        setTimeout(callback, 200);
      }
    }
    typeWriter();
  }

  // Hide cursors initially
  document.getElementById("c2").style.display = "none";
  document.getElementById("c3").style.display = "none";

  setTimeout(() => {
    typeText(line1, text1, 60, () => {
      document.getElementById("c1").style.display = "none";
      document.getElementById("c2").style.display = "inline";
      typeText(line2, text2, 60, () => {
        document.getElementById("c2").style.display = "none";
        document.getElementById("c3").style.display = "inline";
        typeText(line3, text3, 60);
      });
    });
  }, 600); // Wait for the fade up animation before typing
});

// --- MOBILE MENU TOGGLE ---
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-links a, .nav-links button");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
      document.body.classList.toggle("menu-open"); // Prevent scrolling when menu is open
    });

    // Close menu when clicking a link or CTA button
    links.forEach(link => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("active");
        navLinks.classList.remove("active");
        document.body.classList.remove("menu-open");
      });
    });
  }
});
