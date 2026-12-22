const MARKS_PER_QUESTION = 5;
const PASS_MARKS = 100;
const TEST_MINUTES = 45;

const questions = [
  // HTML fundamentals (1-10)
  {q:"Which element should contain the main, unique content of a webpage?",options:["<aside>","<main>","<footer>","<nav>"],answer:1,why:"<main> represents the dominant content of the document. A page should generally have one main element."},
  {q:"Which attribute connects a <label> to an input element?",options:["name","value","for","target"],answer:2,why:'The label for attribute must match the input element id.'},
  {q:"Which input type provides built-in validation for an email-shaped value?",options:['type="text"','type="email"','type="address"','type="mail"'],answer:1,why:'type="email" enables browser email-format validation.'},
  {q:"What is the main purpose of the alt attribute on an image?",options:["Set image width","Add a tooltip only","Provide alternative text","Load the image faster"],answer:2,why:"Alt text communicates the image's meaning when it cannot be seen and supports assistive technology."},
  {q:"Which attribute makes a form control mandatory before normal submission?",options:["validate","required","readonly","checked"],answer:1,why:"The required attribute prevents normal form submission when the control has no valid value."},
  {q:"Which element is most appropriate for a self-contained blog post that could stand on its own?",options:["<article>","<span>","<b>","<label>"],answer:0,why:"The article element represents independently reusable or distributable content."},
  {q:"What does colspan=\"3\" do to a table cell?",options:["Makes it three rows tall","Makes it span three columns","Adds three new cells","Hides three columns"],answer:1,why:"colspan controls how many columns a table cell spans."},
  {q:"Which form method normally places submitted name/value pairs in the URL?",options:["POST","PUT","GET","PATCH"],answer:2,why:"GET appends form data to the URL query string; avoid it for sensitive data."},
  {q:"Which attribute value opens a link in a new browsing context?",options:['target="_self"','target="_blank"','rel="new"','open="tab"'],answer:1,why:'target="_blank" requests a new tab or window. Consider rel="noopener" for security when appropriate.'},
  {q:"Which statement about the disabled and readonly attributes is correct?",options:["Both always submit values","Readonly controls are not submitted","Disabled controls are generally not submitted; readonly values are submitted","Disabled controls can still be edited"],answer:2,why:"Disabled controls are excluded from form submission; readonly controls remain focusable in many cases and their values are submitted."},

  // Colors, backgrounds (11-18)
  {q:"Which CSS declaration sets text color to white?",options:["font-color: white;","text-color: white;","color: white;","foreground: white;"],answer:2,why:"The color property sets the foreground text color."},
  {q:"Which value makes an element's background fully transparent?",options:["background: none;","background-color: transparent;","background-color: clear;","opacity: clear;"],answer:1,why:"transparent is a valid color keyword. background: none also removes a background image, but transparent specifically describes a transparent color."},
  {q:"What does background-repeat: no-repeat do?",options:["Repeats image horizontally only","Repeats image vertically only","Prevents the background image from tiling","Removes the background color"],answer:2,why:"no-repeat displays the background image once instead of tiling it."},
  {q:"A background image should cover the whole container, even if some image edges are cropped. Which value is appropriate?",options:["background-size: contain;","background-size: cover;","background-size: auto-fit;","background-size: stretch;"],answer:1,why:"cover scales the image to cover the container while preserving aspect ratio; cropping may occur."},
  {q:"What is the usual effect of background-size: contain?",options:["Fills the box and crops edges","Fits the entire image inside the box, possibly leaving empty space","Repeats the image","Stretches the image without preserving ratio"],answer:1,why:"contain scales the whole image to fit inside the background positioning area while preserving its aspect ratio."},
  {q:"Which declaration places a background image at the center of an element?",options:["background-align: center;","background-position: center;","background-origin: center;","background-repeat: center;"],answer:1,why:"background-position controls the initial position of a background image."},
  {q:"Which background property controls whether a background is fixed relative to the viewport or scrolls with the element?",options:["background-clip","background-attachment","background-origin","background-position"],answer:1,why:"background-attachment controls whether the background scrolls with the content or is fixed relative to the viewport."},
  {q:"What does background-clip: content-box do?",options:["Paints the background behind border and padding","Restricts background painting to the content area","Clips text to a gradient","Moves the background image to the content"],answer:1,why:"content-box limits the painted background area to the content box, excluding padding and border."},

  // Gradients and images (19-24)
  {q:"Which function creates a smooth color transition along a straight line?",options:["radial-gradient()","conic-gradient()","linear-gradient()","color-gradient()"],answer:2,why:"linear-gradient() creates a gradient along a straight gradient line."},
  {q:"Which gradient spreads colors outward from a central point or shape?",options:["radial-gradient()","linear-gradient()","conic-gradient()","repeat-gradient()"],answer:0,why:"radial-gradient() creates a gradient radiating from an origin."},
  {q:"Which gradient rotates through color stops around a center point?",options:["linear-gradient()","conic-gradient()","radial-gradient()","angle-gradient()"],answer:1,why:"conic-gradient() transitions colors around a center, based on an angle."},
  {q:"Which is valid CSS for a diagonal gradient from red to blue?",options:["background: linear-gradient(45deg, red, blue);","background: gradient(45, red, blue);","background-color: linear(red, blue);","background-image: diagonal(red, blue);"],answer:0,why:"linear-gradient() accepts an angle or direction followed by color stops."},
  {q:"Which declaration uses an image file as a background?",options:["background-image: url('photo.jpg');","background: image('photo.jpg');","image-source: 'photo.jpg';","background-file: url('photo.jpg');"],answer:0,why:"The url() function supplies the image resource for background-image."},
  {q:"Which statement about background-image and background-color is correct?",options:["They cannot be used together","A background color can show beneath a transparent image or while it loads","background-image always removes background-color","background-color controls image size"],answer:1,why:"Background layers can be combined; the background color is painted below background images."},

  // Borders and outline (25-28)
  {q:"Which three values are commonly required to make a visible border?",options:["width, color, position","style, width, color","size, spacing, shade","display, color, radius"],answer:1,why:"A border needs a border style to be visible; width and color define its thickness and color."},
  {q:"Which property rounds the corners of an element's border box?",options:["corner-style","border-radius","outline-radius","border-shape"],answer:1,why:"border-radius rounds the corners of an element's outer border edge."},
  {q:"What is the key difference between outline and border?",options:["Outline takes layout space; border does not","Border is always outside outline","Outline does not take up layout space; border is part of the box model","They are identical"],answer:2,why:"An outline is drawn outside the border and does not affect element dimensions or layout."},
  {q:"What does outline: none do?",options:["Removes the element from the page","Removes the visible outline","Disables all borders","Makes the element transparent"],answer:1,why:"outline: none removes the outline. Do not remove keyboard focus indicators without providing an accessible replacement."},

  // Box model and sizing (29-33)
  {q:"In the CSS box model, which area is directly outside the content and inside the border?",options:["Margin","Padding","Outline","Gap"],answer:1,why:"Padding is the space between content and border."},
  {q:"What does box-sizing: border-box change?",options:["Width includes content, padding and border","Margin is included in width","Border is removed from width","Width becomes automatic"],answer:0,why:"With border-box, the declared width and height include content, padding and border."},
  {q:"An element has width: 200px, padding: 20px on both sides and border: 5px on both sides. With content-box, what is its total outer width (ignoring margin)?",options:["200px","220px","250px","250? no"],answer:2,why:"200 + 40 padding + 10 border = 250px total outer width."},
  {q:"Which property creates space outside an element's border?",options:["padding","margin","outline-offset","line-height"],answer:1,why:"Margin creates outer spacing around the border box."},
  {q:"What does width: 100% generally mean?",options:["100 pixels wide","100% of the containing block's available width, subject to box sizing and constraints","Always the full viewport width","Twice the parent width"],answer:1,why:"Percentage width is generally resolved against the containing block, with box sizing and min/max constraints affecting the result."},

  // Fonts and text (34-37)
  {q:"Which property selects the typeface, such as Arial or Poppins?",options:["font-style","font-family","font-weight","text-transform"],answer:1,why:"font-family specifies the prioritized list of typefaces."},
  {q:"Which font-weight value commonly represents bold text?",options:["100","300","400","700"],answer:3,why:"700 commonly maps to bold; 400 is normal. Available weights depend on the font."},
  {q:"Which property controls the vertical distance between lines of text?",options:["letter-spacing","word-spacing","line-height","font-variant"],answer:2,why:"line-height sets the height of a line box and affects vertical spacing between lines."},
  {q:"Which declaration makes text italic?",options:["font-weight: italic;","font-style: italic;","text-decoration: italic;","font-family: italic;"],answer:1,why:"font-style controls normal, italic or oblique styling."},

  // Position and practical CSS (38-40)
  {q:"An element with position: absolute is normally positioned relative to which ancestor?",options:["Always the body","The nearest ancestor with a non-static position, if one exists","The previous sibling","The nearest element with display: flex"],answer:1,why:"An absolutely positioned element uses its nearest positioned ancestor as its containing block in the common case."},
  {q:"Which position value keeps an element in the normal flow until a scroll threshold is reached, then sticks within its scroll container?",options:["fixed","absolute","sticky","static"],answer:2,why:"position: sticky behaves like relative positioning until its threshold is reached, then sticks within its scrolling context."},
  {q:"Which declaration places an element above another positioned element when their stacking contexts overlap?",options:["z-index: 10;","stack: top;","layer: 10;","position-index: 10;"],answer:0,why:"z-index controls stack order for applicable elements within stacking-context rules."}
];

const form = document.getElementById("testForm");
const startBtn = document.getElementById("startBtn");
const quizArea = document.getElementById("quizArea");
const questionsBox = document.getElementById("questions");
const answeredCount = document.getElementById("answeredCount");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const formMessage = document.getElementById("formMessage");
const resultBox = document.getElementById("result");
const reviewBox = document.getElementById("review");
const studentInfo = document.getElementById("studentInfo");

let secondsLeft = TEST_MINUTES * 60;
let timerId = null;
let submitted = false;

function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function fmt(value) {
  const safe = esc(value);
  return /&lt;|="/.test(safe) ? `<code>${safe}</code>` : safe;
}

document.getElementById("testDate").value = new Date().toLocaleDateString("en-GB", {
  day: "2-digit", month: "long", year: "numeric"
});

function renderQuestions() {
  questionsBox.innerHTML = questions.map((item, i) => {
    const options = item.options.map((option, j) => `
      <label class="option">
        <input type="radio" name="q${i}" value="${j}">
        <span class="option-letter">${String.fromCharCode(65 + j)}</span>
        <span>${fmt(option)}</span>
      </label>`).join("");
    return `
      <article class="question" id="box${i}">
        <fieldset>
          <legend><span class="q-number">Q${String(i + 1).padStart(2, "0")}</span> ${esc(item.q)} <span class="marks">5 marks</span></legend>
          <div class="options">${options}</div>
        </fieldset>
      </article>`;
  }).join("");
}

function countAnswered() {
  return questions.filter((_, i) => form.querySelector(`input[name="q${i}"]:checked`)).length;
}
function updateProgress() {
  const count = countAnswered();
  answeredCount.textContent = `Answered: ${count} / ${questions.length}`;
  progressBar.style.width = `${(count / questions.length) * 100}%`;
}
function updateTimer() {
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  timerEl.textContent = `${minutes}:${seconds}`;
  timerEl.classList.toggle("low", secondsLeft <= 300);
}
function finishTest(autoSubmitted = false) {
  if (submitted) return;
  submitted = true;
  clearInterval(timerId);

  let correct = 0;
  let reviewHtml = "";
  questions.forEach((item, i) => {
    const picked = form.querySelector(`input[name="q${i}"]:checked`);
    const pickedIndex = picked ? Number(picked.value) : -1;
    const isRight = pickedIndex === item.answer;
    if (isRight) correct++;
    reviewHtml += `
      <article class="review-item ${isRight ? "right" : "wrong"}">
        <p class="review-q">Q${i + 1}. ${esc(item.q)}</p>
        <p><strong>Your answer:</strong> ${pickedIndex >= 0 ? fmt(item.options[pickedIndex]) : "Not answered"}</p>
        ${isRight ? "" : `<p><strong>Correct answer:</strong> ${fmt(item.options[item.answer])}</p>`}
        <p class="explanation">${esc(item.why)}</p>
      </article>`;
  });

  const marks = correct * MARKS_PER_QUESTION;
  const total = questions.length * MARKS_PER_QUESTION;
  const passed = marks >= PASS_MARKS;
  document.getElementById("rName").textContent = document.getElementById("studentName").value;
  document.getElementById("rRoll").textContent = document.getElementById("rollNo").value;
  document.getElementById("rCourse").textContent = document.getElementById("course").value;
  document.getElementById("rCorrect").textContent = `${correct} out of ${questions.length}`;
  document.getElementById("rMarks").textContent = `${marks} / ${total}`;
  document.getElementById("rPercent").textContent = `${Math.round(marks / total * 100)}%`;
  document.getElementById("rStatus").innerHTML = `<span class="${passed ? "pass" : "fail"}">${passed ? "PASS" : "FAIL"}</span>${autoSubmitted ? ' <small>(Time ended)</small>' : ""}`;
  reviewBox.innerHTML = reviewHtml;
  form.hidden = true;
  resultBox.hidden = false;
  window.scrollTo({top: 0, behavior: "smooth"});
}

startBtn.addEventListener("click", () => {
  const fields = studentInfo.querySelectorAll("input, select");
  for (const field of fields) {
    if (!field.checkValidity()) {
      field.reportValidity();
      return;
    }
  }
  fields.forEach(field => {
    if (field.tagName === "SELECT") field.disabled = true;
    else field.readOnly = true;
  });
  studentInfo.querySelector(".instructions").hidden = true;
  startBtn.hidden = true;
  renderQuestions();
  quizArea.hidden = false;
  updateProgress();
  updateTimer();
  timerId = setInterval(() => {
    secondsLeft--;
    updateTimer();
    if (secondsLeft <= 0) finishTest(true);
  }, 1000);
  quizArea.scrollIntoView({behavior: "smooth"});
});

questionsBox.addEventListener("change", () => {
  updateProgress();
  formMessage.hidden = true;
  document.querySelectorAll(".question").forEach(box => box.classList.remove("missing"));
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (submitted) return;
  const unanswered = [];
  questions.forEach((_, i) => {
    const answered = form.querySelector(`input[name="q${i}"]:checked`);
    document.getElementById(`box${i}`).classList.toggle("missing", !answered);
    if (!answered) unanswered.push(i + 1);
  });
  if (unanswered.length) {
    formMessage.textContent = `Please answer all questions. Unanswered question numbers: ${unanswered.join(", ")}.`;
    formMessage.hidden = false;
    document.getElementById(`box${unanswered[0] - 1}`).scrollIntoView({behavior: "smooth", block: "center"});
    return;
  }
  finishTest(false);
});

document.getElementById("printBtn").addEventListener("click", () => window.print());
document.getElementById("retakeBtn").addEventListener("click", () => location.reload());
