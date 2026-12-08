// ============================================
// MediConnect — MediBot (Offline Health Chatbot)
// No API, no database — pure JS + lab-database.js
// ============================================

(function() {

// ── KNOWLEDGE BASE ──────────────────────────────────────
const GREETINGS = [
  "Hey there! 👋 I'm MediBot, your health assistant. Ask me about lab tests, symptoms, or which doctor to see!",
  "Hi! 😊 I'm here to help you understand your health better. Try asking about a lab test or condition!",
  "Hello! 🏥 I can help with lab test info, normal ranges, conditions, and doctor recommendations. What's on your mind?"
];

const HELP_RESPONSES = [
  "Here's what I can help with:\n\n🧪 **Lab Tests** — 'What is hemoglobin?' or 'Normal range for glucose'\n🔬 **Conditions** — 'What causes anemia?' or 'Tell me about diabetes'\n🩺 **Doctor Help** — 'Which doctor for high cholesterol?' or 'I need a cardiologist'\n📋 **How-to** — 'How do I upload results?' or 'How to use this app'\n\nJust type naturally — I'll do my best! 😊"
];

const PLATFORM_HELP = {
  'upload results': "To upload lab results:\n1. Click **Upload Lab Results** on your dashboard\n2. Select the tests you took\n3. Enter your values\n4. Click **Analyze** to see your results! 🧪",
  'upload xray': "To upload an X-ray:\n1. Click **Upload X-Ray** on your dashboard\n2. Drag & drop your X-ray image (JPG/PNG)\n3. Wait for the AI to analyze it\n4. View your results and doctor recommendations! 🩻",
  'find doctor': "To find a doctor:\n1. Click **Find Doctors** on your dashboard\n2. Browse or search by name/specialty\n3. Click **View Profile** to see details and reviews\n4. Call them directly from their profile! 🩺",
  'leave review': "To leave a review:\n1. Go to a doctor's profile page\n2. Scroll down to **Patient Reviews**\n3. Pick your star rating and write your experience\n4. Click **Submit Review**! ⭐",
  'how to use': "MediConnect helps you:\n\n🧪 Upload lab results for instant analysis\n🩻 Upload X-rays for AI screening\n🩺 Find specialists matched to your condition\n⭐ Read & write doctor reviews\n\nStart by uploading your lab results or X-ray from the dashboard!",
};

const SPECIALTY_INFO = {
  'cardiologist': { emoji: '❤️', desc: 'Heart & blood vessel specialist', treats: 'high cholesterol, heart disease, blood pressure issues' },
  'endocrinologist': { emoji: '🦋', desc: 'Hormone & metabolism specialist', treats: 'diabetes, thyroid disorders, hormonal imbalances' },
  'hematologist': { emoji: '🩸', desc: 'Blood disorder specialist', treats: 'anemia, blood clotting issues, leukemia' },
  'nephrologist': { emoji: '🫘', desc: 'Kidney specialist', treats: 'kidney disease, dialysis, kidney stones' },
  'hepatologist': { emoji: '🫁', desc: 'Liver specialist', treats: 'hepatitis, fatty liver, liver cirrhosis' },
  'pulmonologist': { emoji: '🌬️', desc: 'Lung & respiratory specialist', treats: 'asthma, COPD, pneumonia, lung infections' },
  'neurologist': { emoji: '🧠', desc: 'Brain & nervous system specialist', treats: 'migraines, epilepsy, nerve disorders' },
  'general physician': { emoji: '🏥', desc: 'Primary care doctor', treats: 'general health, infections, vitamin deficiencies, checkups' },
};

const CONDITION_INFO = {
  'diabetes': "🩸 **Diabetes** is a condition where blood sugar levels are too high. It's detected by high Blood Glucose (>100 mg/dL) or high HbA1c (>5.7%). You should see an **Endocrinologist**.",
  'anemia': "🔴 **Anemia** means your blood doesn't carry enough oxygen. It's detected by low Hemoglobin (<12 g/dL) or low Hematocrit. You should see a **Hematologist**.",
  'hypothyroidism': "🦋 **Hypothyroidism** is an underactive thyroid. Detected by high TSH (>4.0 mIU/L) or low Free T4. See an **Endocrinologist**.",
  'hyperthyroidism': "🦋 **Hyperthyroidism** is an overactive thyroid. Detected by low TSH (<0.4 mIU/L) or high Free T4. See an **Endocrinologist**.",
  'kidney disease': "🫘 **Kidney Disease** means your kidneys aren't filtering well. Detected by high Creatinine (>1.2 mg/dL) or high BUN. See a **Nephrologist**.",
  'liver disease': "🫁 **Liver Disease** affects your liver function. Detected by high ALT (>56 U/L), high AST, or high Bilirubin. See a **Hepatologist**.",
  'hepatitis': "🟠 **Hepatitis** is liver inflammation. Detected by high ALT, AST, and Bilirubin levels. See a **Hepatologist**.",
  'high cholesterol': "💛 **High Cholesterol** increases heart disease risk. Detected by Total Cholesterol >200 mg/dL or LDL >100 mg/dL. See a **Cardiologist**.",
  'iron deficiency': "🔩 **Iron Deficiency** can cause fatigue and weakness. Detected by low Serum Iron (<60 μg/dL) or low Ferritin. See a **Hematologist**.",
  'vitamin d deficiency': "☀️ **Vitamin D Deficiency** affects bones and immunity. Detected by levels below 30 ng/mL. See a **General Physician**.",
  'infection': "🔥 **Infection** is indicated by high WBC count (>11,000), high CRP, or high ESR. See a **General Physician** for evaluation.",
};

const EMOJI_REACTIONS = ['💡', '🔍', '📋', '✨', '🧠', '💪'];

// ── RESPONSE ENGINE ─────────────────────────────────────
function getResponse(input) {
  var q = input.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|salam|marhaba|good morning|good evening|yo|sup)/.test(q)) {
    return GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
  }

  // Help
  if (/^(help|what can you do|how do you work|commands|menu)/.test(q)) {
    return HELP_RESPONSES[0];
  }

  // Thanks
  if (/^(thanks|thank you|thx|merci|shukran)/.test(q)) {
    return "You're welcome! 😊 Let me know if you need anything else.";
  }

  // Goodbye
  if (/^(bye|goodbye|see you|later|khalas)/.test(q)) {
    return "Take care! 🌟 Remember, your health comes first. See you next time!";
  }

  // Platform help
  for (var key in PLATFORM_HELP) {
    if (q.indexOf(key) !== -1) return PLATFORM_HELP[key];
  }
  if (/how.*(upload|submit|enter).*(result|test|lab)/.test(q)) return PLATFORM_HELP['upload results'];
  if (/how.*(upload|submit).*(xray|x-ray|image)/.test(q)) return PLATFORM_HELP['upload xray'];
  if (/how.*(find|search|get).*(doctor)/.test(q)) return PLATFORM_HELP['find doctor'];
  if (/how.*(leave|write|submit).*(review|comment|rating)/.test(q)) return PLATFORM_HELP['leave review'];
  if (/how.*(use|work|start|begin)/.test(q)) return PLATFORM_HELP['how to use'];

  // Condition info
  for (var cond in CONDITION_INFO) {
    if (q.indexOf(cond) !== -1) return CONDITION_INFO[cond];
  }
  if (/pre.?diabetes/.test(q)) return CONDITION_INFO['diabetes'];
  if (/cholesterol/.test(q)) return CONDITION_INFO['high cholesterol'];
  if (/thyroid/.test(q) && /low|under/.test(q)) return CONDITION_INFO['hypothyroidism'];
  if (/thyroid/.test(q) && /high|over/.test(q)) return CONDITION_INFO['hyperthyroidism'];
  if (/thyroid/.test(q)) return "🦋 **Thyroid disorders** include hypothyroidism (underactive) and hyperthyroidism (overactive). They're detected by TSH and T4 tests. See an **Endocrinologist**.";

  // Specialty questions
  for (var spec in SPECIALTY_INFO) {
    if (q.indexOf(spec) !== -1) {
      var s = SPECIALTY_INFO[spec];
      return s.emoji + " A **" + spec.charAt(0).toUpperCase() + spec.slice(1) + "** is a " + s.desc + ". They treat: " + s.treats + ".";
    }
  }

  // "Which doctor for X" questions
  if (/which doctor|what doctor|who should i see|what specialist|recommend.*doctor/.test(q)) {
    if (/heart|cholesterol|blood pressure|cardio/.test(q)) return "❤️ You should see a **Cardiologist** for heart and cholesterol issues.";
    if (/sugar|glucose|diabetes|thyroid|hormone/.test(q)) return "🦋 You should see an **Endocrinologist** for diabetes and hormone issues.";
    if (/blood|anemia|iron|b12/.test(q)) return "🩸 You should see a **Hematologist** for blood disorders.";
    if (/kidney|creatinine/.test(q)) return "🫘 You should see a **Nephrologist** for kidney issues.";
    if (/liver|hepat|bilirubin/.test(q)) return "🫁 You should see a **Hepatologist** for liver issues.";
    if (/lung|breath|respiratory|chest|xray|x-ray|pneumonia/.test(q)) return "🌬️ You should see a **Pulmonologist** for lung and respiratory issues.";
    if (/brain|nerve|headache|migraine|epilepsy/.test(q)) return "🧠 You should see a **Neurologist** for brain and nerve issues.";
    return "🩺 Based on your symptoms, start with a **General Physician** who can refer you to the right specialist. You can also upload your lab results and I'll recommend a doctor based on your values!";
  }

  // Lab test questions
  if (typeof LAB_TESTS_DB !== 'undefined') {
    for (var testId in LAB_TESTS_DB) {
      var test = LAB_TESTS_DB[testId];
      var testNameLower = test.name.toLowerCase();
      var testIdLower = testId.toLowerCase();
      if (q.indexOf(testNameLower) !== -1 || q.indexOf(testIdLower) !== -1 ||
          (testId === 'glucose' && q.indexOf('blood sugar') !== -1) ||
          (testId === 'hemoglobin' && (q.indexOf('hgb') !== -1 || q.indexOf('hemoglobin') !== -1)) ||
          (testId === 'wbc' && (q.indexOf('white blood') !== -1 || q.indexOf('wbc') !== -1)) ||
          (testId === 'tsh' && q.indexOf('tsh') !== -1) ||
          (testId === 'alt' && q.indexOf('alt ') !== -1) ||
          (testId === 'ast' && q.indexOf('ast ') !== -1) ||
          (testId === 'crp' && q.indexOf('crp') !== -1) ||
          (testId === 'esr' && q.indexOf('esr') !== -1) ||
          (testId === 'bun' && q.indexOf('bun') !== -1) ||
          (testId === 'ldl' && q.indexOf('ldl') !== -1) ||
          (testId === 'hdl' && q.indexOf('hdl') !== -1)) {

        if (/normal|range|level/.test(q)) {
          return test.icon + " **" + test.name + "** normal range is **" + test.normalMin + " – " + test.normalMax + " " + test.unit + "**.\n\n" + test.description + ".";
        }
        if (/high|elevated|above/.test(q)) {
          var highConds = test.conditions.high.length > 0 ? test.conditions.high.join(', ') : 'No specific conditions listed';
          return test.icon + " High **" + test.name + "** (above " + test.normalMax + " " + test.unit + ") may indicate:\n**" + highConds + "**";
        }
        if (/low|below|deficien/.test(q)) {
          var lowConds = test.conditions.low.length > 0 ? test.conditions.low.join(', ') : 'No specific conditions listed';
          return test.icon + " Low **" + test.name + "** (below " + test.normalMin + " " + test.unit + ") may indicate:\n**" + lowConds + "**";
        }
        // General info
        return test.icon + " **" + test.name + "**\n\n" + test.description + ".\n\n📏 Normal range: **" + test.normalMin + " – " + test.normalMax + " " + test.unit + "**\n📂 Category: " + test.category;
      }
    }
  }

  // Normal range catch-all
  if (/normal range|reference range|what.?s normal/.test(q)) {
    return "📏 I can look up normal ranges for you! Try asking:\n• 'Normal range for glucose'\n• 'What's the normal hemoglobin level?'\n• 'TSH normal range'";
  }

  // Symptoms
  if (/tired|fatigue|exhausted|weak/.test(q)) return "😴 Fatigue can be caused by **Anemia**, **Thyroid issues**, **Vitamin D deficiency**, or **Iron deficiency**. I recommend uploading your lab results — checking Hemoglobin, TSH, Vitamin D, and Iron levels will help identify the cause!";
  if (/headache|head pain|migraine/.test(q)) return "🤕 Frequent headaches can have many causes. If they're severe or recurring, see a **Neurologist**. Blood pressure and basic blood tests can help rule out other causes.";
  if (/weight gain|gaining weight/.test(q)) return "⚖️ Unexplained weight gain could be related to **Hypothyroidism** or **Metabolic Syndrome**. Check your TSH and glucose levels. See an **Endocrinologist** if levels are off.";
  if (/weight loss|losing weight/.test(q)) return "⚖️ Unexplained weight loss could indicate **Hyperthyroidism**, **Diabetes**, or other conditions. Check TSH, glucose, and basic blood panels. See an **Endocrinologist**.";
  if (/hair loss|hair falling/.test(q)) return "💇 Hair loss can be related to **Iron Deficiency**, **Thyroid disorders**, or **Vitamin D deficiency**. Check Ferritin, TSH, and Vitamin D levels!";
  if (/dizzy|dizziness|lightheaded/.test(q)) return "😵 Dizziness can be caused by **Anemia**, **Low blood sugar**, or **Dehydration**. Check your Hemoglobin and Glucose levels. If persistent, see a doctor.";

  // Fallback
  var fallbacks = [
    "🤔 I'm not sure about that one. Try asking about a specific lab test, condition, or which doctor to see!",
    "Hmm, I didn't catch that. I'm best at lab tests, conditions, and doctor recommendations. Type **help** to see what I can do! 💡",
    "I don't have an answer for that yet. Try asking something like 'What is hemoglobin?' or 'Which doctor for diabetes?' 🩺",
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

// ── FORMAT MESSAGE (simple markdown) ────────────────────
function formatMsg(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

// ── BUILD CHAT UI ───────────────────────────────────────
function buildChat() {
  var style = document.createElement('style');
  style.textContent = `
    .medibot-fab {
      position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 9998;
      width: 62px; height: 62px; border-radius: 50%;
      background: linear-gradient(135deg, #0f4d5a 0%, #1a8a9b 100%);
      border: none; cursor: pointer;
      box-shadow: 0 6px 28px rgba(10,46,53,.35);
      display: flex; align-items: center; justify-content: center;
      transition: transform .2s, box-shadow .2s;
      animation: medibot-pulse 3s infinite;
    }
    .medibot-fab:hover { transform: scale(1.08); box-shadow: 0 8px 36px rgba(10,46,53,.45); }
    .medibot-fab.open { animation: none; }
    .medibot-fab-icon { font-size: 1.6rem; transition: transform .3s; }
    .medibot-fab.open .medibot-fab-icon { transform: rotate(90deg); }
    @keyframes medibot-pulse {
      0%, 100% { box-shadow: 0 6px 28px rgba(10,46,53,.35); }
      50% { box-shadow: 0 6px 28px rgba(10,46,53,.35), 0 0 0 12px rgba(26,138,155,.12); }
    }

    .medibot-window {
      position: fixed; bottom: 6.5rem; right: 1.5rem; z-index: 9997;
      width: 380px; max-height: 520px; border-radius: 20px;
      background: #f8f7f4;
      box-shadow: 0 20px 60px rgba(10,46,53,.25), 0 0 0 1px rgba(10,46,53,.08);
      display: flex; flex-direction: column; overflow: hidden;
      transform: scale(0.4) translateY(40px); opacity: 0;
      transform-origin: bottom right;
      transition: transform .35s cubic-bezier(.4,0,.2,1), opacity .25s;
      pointer-events: none;
    }
    .medibot-window.open {
      transform: scale(1) translateY(0); opacity: 1; pointer-events: auto;
    }

    .medibot-header {
      background: linear-gradient(135deg, #0a2e35 0%, #0f4d5a 100%);
      padding: 1.1rem 1.25rem;
      display: flex; align-items: center; gap: .75rem;
    }
    .medibot-header-av {
      width: 40px; height: 40px; border-radius: 12px;
      background: linear-gradient(135deg, #27a7ba, #1a8a9b);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem; flex-shrink: 0;
    }
    .medibot-header-info h4 { color: #fff; font-size: .95rem; font-weight: 700; margin: 0; font-family: 'DM Sans', sans-serif; }
    .medibot-header-info p { color: rgba(255,255,255,.5); font-size: .75rem; margin: .1rem 0 0; }
    .medibot-online { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #34d399; margin-right: .35rem; }

    .medibot-messages {
      flex: 1; overflow-y: auto; padding: 1rem 1rem .5rem;
      display: flex; flex-direction: column; gap: .6rem;
      min-height: 280px; max-height: 340px;
      scroll-behavior: smooth;
    }
    .medibot-messages::-webkit-scrollbar { width: 4px; }
    .medibot-messages::-webkit-scrollbar-thumb { background: rgba(10,46,53,.15); border-radius: 4px; }

    .medibot-msg {
      max-width: 85%; padding: .7rem 1rem;
      font-size: .84rem; line-height: 1.55;
      animation: medibot-msgIn .3s cubic-bezier(.4,0,.2,1);
    }
    @keyframes medibot-msgIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .medibot-msg.bot {
      background: #fff; color: #1a1a1a;
      border-radius: 4px 16px 16px 16px;
      align-self: flex-start;
      box-shadow: 0 2px 8px rgba(10,46,53,.06);
      border: 1px solid rgba(10,46,53,.06);
    }
    .medibot-msg.user {
      background: linear-gradient(135deg, #0f4d5a, #1a8a9b);
      color: #fff;
      border-radius: 16px 4px 16px 16px;
      align-self: flex-end;
    }
    .medibot-msg.bot strong { color: #0f4d5a; }

    .medibot-typing {
      align-self: flex-start;
      display: flex; gap: .3rem; padding: .6rem .9rem;
      background: #fff; border-radius: 4px 16px 16px 16px;
      border: 1px solid rgba(10,46,53,.06);
    }
    .medibot-typing span {
      width: 7px; height: 7px; border-radius: 50%;
      background: #1a8a9b; opacity: .4;
      animation: medibot-dot 1.2s infinite;
    }
    .medibot-typing span:nth-child(2) { animation-delay: .2s; }
    .medibot-typing span:nth-child(3) { animation-delay: .4s; }
    @keyframes medibot-dot {
      0%, 60%, 100% { opacity: .4; transform: translateY(0); }
      30% { opacity: 1; transform: translateY(-4px); }
    }

    .medibot-suggestions {
      display: flex; flex-wrap: wrap; gap: .35rem;
      padding: .5rem 1rem .25rem;
    }
    .medibot-suggestion {
      padding: .35rem .7rem; border-radius: 20px;
      background: #fff; border: 1.5px solid rgba(10,46,53,.1);
      font-size: .72rem; font-weight: 600; color: #0f4d5a;
      cursor: pointer; transition: all .15s;
      font-family: 'DM Sans', sans-serif;
    }
    .medibot-suggestion:hover {
      background: #0f4d5a; color: #fff; border-color: #0f4d5a;
    }

    .medibot-input-bar {
      padding: .75rem 1rem; border-top: 1px solid rgba(10,46,53,.08);
      display: flex; gap: .5rem; align-items: center;
      background: #fff;
    }
    .medibot-input {
      flex: 1; border: 1.5px solid rgba(10,46,53,.12);
      border-radius: 12px; padding: .6rem .9rem;
      font-size: .84rem; font-family: 'DM Sans', sans-serif;
      outline: none; transition: border-color .2s;
      color: #1a1a1a; background: #f8f7f4;
    }
    .medibot-input:focus { border-color: #1a8a9b; }
    .medibot-input::placeholder { color: #aaa; }
    .medibot-send {
      width: 38px; height: 38px; border-radius: 12px;
      background: linear-gradient(135deg, #0f4d5a, #1a8a9b);
      border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: transform .15s, opacity .15s;
      flex-shrink: 0;
    }
    .medibot-send:hover { transform: scale(1.06); }
    .medibot-send:active { transform: scale(0.95); }
    .medibot-send svg { stroke: #fff; }

    .medibot-badge {
      position: absolute; top: -4px; right: -4px;
      width: 20px; height: 20px; border-radius: 50%;
      background: #e85d4a; color: #fff;
      font-size: .65rem; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      border: 2px solid #f8f7f4;
      animation: medibot-badgePop .4s cubic-bezier(.4,0,.2,1);
    }
    @keyframes medibot-badgePop { from { transform: scale(0); } to { transform: scale(1); } }

    @media (max-width: 500px) {
      .medibot-window { width: calc(100vw - 1.5rem); right: .75rem; bottom: 5.5rem; max-height: 70vh; }
      .medibot-fab { bottom: 1rem; right: 1rem; width: 56px; height: 56px; }
    }
  `;
  document.head.appendChild(style);

  // FAB button
  var fab = document.createElement('button');
  fab.className = 'medibot-fab';
  fab.id = 'medibotFab';
  fab.innerHTML = '<span class="medibot-fab-icon">🤖</span><span class="medibot-badge" id="medibotBadge">1</span>';
  fab.onclick = toggleChat;
  document.body.appendChild(fab);

  // Chat window
  var win = document.createElement('div');
  win.className = 'medibot-window';
  win.id = 'medibotWindow';
  win.innerHTML = `
    <div class="medibot-header">
      <div class="medibot-header-av">🤖</div>
      <div class="medibot-header-info">
        <h4>MediBot</h4>
        <p><span class="medibot-online"></span>Online — Ask me anything</p>
      </div>
    </div>
    <div class="medibot-messages" id="medibotMessages"></div>
    <div class="medibot-suggestions" id="medibotSuggestions">
      <button class="medibot-suggestion" onclick="medibotAsk(this.textContent)">What is hemoglobin?</button>
      <button class="medibot-suggestion" onclick="medibotAsk(this.textContent)">Normal glucose range</button>
      <button class="medibot-suggestion" onclick="medibotAsk(this.textContent)">Which doctor for diabetes?</button>
      <button class="medibot-suggestion" onclick="medibotAsk(this.textContent)">How to upload results</button>
      <button class="medibot-suggestion" onclick="medibotAsk(this.textContent)">I feel tired</button>
    </div>
    <div class="medibot-input-bar">
      <input type="text" class="medibot-input" id="medibotInput" placeholder="Ask about tests, conditions, doctors…" autocomplete="off"/>
      <button class="medibot-send" onclick="medibotSend()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      </button>
    </div>`;
  document.body.appendChild(win);

  // Enter key
  document.getElementById('medibotInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') medibotSend();
  });

  // Welcome message after delay
  setTimeout(function() {
    addBotMessage(GREETINGS[Math.floor(Math.random() * GREETINGS.length)]);
  }, 600);
}

// ── CHAT LOGIC ──────────────────────────────────────────
var chatOpen = false;

function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('medibotWindow').classList.toggle('open', chatOpen);
  document.getElementById('medibotFab').classList.toggle('open', chatOpen);
  var badge = document.getElementById('medibotBadge');
  if (badge) badge.remove();
  if (chatOpen) {
    setTimeout(function() { document.getElementById('medibotInput').focus(); }, 350);
  }
}

function addBotMessage(text) {
  var container = document.getElementById('medibotMessages');
  var div = document.createElement('div');
  div.className = 'medibot-msg bot';
  div.innerHTML = formatMsg(text);
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function addUserMessage(text) {
  var container = document.getElementById('medibotMessages');
  var div = document.createElement('div');
  div.className = 'medibot-msg user';
  div.textContent = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showTyping() {
  var container = document.getElementById('medibotMessages');
  var div = document.createElement('div');
  div.className = 'medibot-typing';
  div.id = 'medibotTyping';
  div.innerHTML = '<span></span><span></span><span></span>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function hideTyping() {
  var el = document.getElementById('medibotTyping');
  if (el) el.remove();
}

window.medibotSend = function() {
  var input = document.getElementById('medibotInput');
  var text = input.value.trim();
  if (!text) return;
  input.value = '';
  addUserMessage(text);

  // Hide suggestions after first message
  var sugg = document.getElementById('medibotSuggestions');
  if (sugg) sugg.style.display = 'none';

  showTyping();
  var delay = 400 + Math.random() * 600;
  setTimeout(function() {
    hideTyping();
    var response = getResponse(text);
    addBotMessage(response);
  }, delay);
};

window.medibotAsk = function(text) {
  document.getElementById('medibotInput').value = text;
  medibotSend();
};

window.toggleChat = toggleChat;

// ── INIT ────────────────────────────────────────────────
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', buildChat);
} else {
  buildChat();
}

})();
