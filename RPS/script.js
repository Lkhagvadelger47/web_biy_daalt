let userScore = 0;
let computerScore = 0;

const userScoreSpan = document.getElementById("user-score");
const computerScoreSpan = document.getElementById("computer-score");
const resultArea = document.getElementById('result-area');

const rockBtn = document.getElementById('r');
const paperBtn = document.getElementById('p');
const scissorsBtn = document.getElementById('s');

// Компьютерын санамсаргүй сонголт
function getComputerChoice() {
  const choices = ['r', 'p', 's'];
  const randomNumber = Math.floor(Math.random() * 3);
  return choices[randomNumber];
}

// Үсгийг дүрс (Emoji) болгох
function getEmoji(letter) {
  if (letter === 'r') return '✊';
  if (letter === 'p') return '✋';
  return '✌️';
}

// Үсгийг үг рүү хөрвүүлэх
function convertToWord(letter) {
  if (letter === 'r') return 'Rock';
  if (letter === 'p') return 'Paper';
  return 'Scissors';
}

// Хоёр талын сонголт болон үр дүнг зэрэгцүүлж харуулах функц
function renderResult(userChoice, computerChoice, status) {
  // Ялсан нь ногоон, ялагдсан нь саарал, тэнцвэл цагаан өнгөтэй болох тохиргоо
  let userStyle = 'border-white text-white';
  let compStyle = 'border-white text-white';
  let statusMessage = "It's a draw!";
  let messageColor = 'text-slate-300';

  if (status === 'win') {
    userStyle = 'border-green-500 bg-green-500/20 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)] scale-105';
    compStyle = 'border-slate-600 bg-slate-800/50 text-slate-500 opacity-60';
    statusMessage = 'You Win! 🔥';
    messageColor = 'text-green-400';
  } else if (status === 'lose') {
    userStyle = 'border-slate-600 bg-slate-800/50 text-slate-500 opacity-60';
    compStyle = 'border-green-500 bg-green-500/20 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)] scale-105';
    statusMessage = 'You Lose...';
    messageColor = 'text-slate-400';
  }

  resultArea.innerHTML = `
    <div class="flex items-center justify-center gap-6 sm:gap-10 mb-3">
      <!-- Хэрэглэгчийн гаргасан зүйл -->
      <div class="flex flex-col items-center">
        <span class="text-xs uppercase tracking-widest text-slate-400 mb-1">User</span>
        <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 flex items-center justify-center text-3xl sm:text-4xl transition-all duration-300 ${userStyle}">
          ${getEmoji(userChoice)}
        </div>
        <span class="text-xs font-semibold mt-1">${convertToWord(userChoice)}</span>
      </div>

      <span class="text-xl font-extrabold text-slate-500">VS</span>

      <!-- Компьютерын гаргасан зүйл -->
      <div class="flex flex-col items-center">
        <span class="text-xs uppercase tracking-widest text-slate-400 mb-1">Comp</span>
        <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 flex items-center justify-center text-3xl sm:text-4xl transition-all duration-300 ${compStyle}">
          ${getEmoji(computerChoice)}
        </div>
        <span class="text-xs font-semibold mt-1">${convertToWord(computerChoice)}</span>
      </div>
    </div>

    <p class="text-xl sm:text-2xl font-bold ${messageColor}">
      ${statusMessage}
    </p>
  `;
}

// Хэрэглэгч хожих үед
function win(userChoice, computerChoice) {
  userScore++;
  userScoreSpan.textContent = userScore;
  renderResult(userChoice, computerChoice, 'win');
}

// Хэрэглэгч хожигдох үед
function lose(userChoice, computerChoice) {
  computerScore++;
  computerScoreSpan.textContent = computerScore;
  renderResult(userChoice, computerChoice, 'lose');
}

// Тэнцэх үед
function draw(userChoice, computerChoice) {
  renderResult(userChoice, computerChoice, 'draw');
}

// Тоглоомын үндсэн логик
function game(userChoice) {
  const computerChoice = getComputerChoice();
  switch (userChoice + computerChoice) {
    case 'rs':
    case 'pr':
    case 'sp':
      win(userChoice, computerChoice);
      break;
    case 'rp':
    case 'ps':
    case 'sr':
      lose(userChoice, computerChoice);
      break;
    case 'rr':
    case 'pp':
    case 'ss':
      draw(userChoice, computerChoice);
      break;
  }
}

// Товчнууд дээр дарах үед
rockBtn.addEventListener('click', () => game('r'));
paperBtn.addEventListener('click', () => game('p'));
scissorsBtn.addEventListener('click', () => game('s'));
