/* ==========================================================================
   QUIZ : ALIMENTATION & CERVEAU - VERSION FINALE
   ========================================================================== */

const questions = [
  { q: "As-tu pris un petit-déjeuner ?", options: ["Oui, un petit-déjeuner complet", "Oui, mais rapide", "Non, pas aujourd’hui", "Je ne prends presque jamais de petit-déjeuner"] },
  { q: "Combien de fruits ou légumes aujourd’hui ?", options: ["4 portions ou plus", "2 à 3 portions", "1 portion", "Aucun"] },
  { q: "As-tu consommé des boissons sucrées ou énergétiques ?", options: ["Aucune", "1 boisson", "2 boissons", "3 ou plus"] },
 { 
  q: "As-tu mangé des aliments riches en oméga-3 aujourd'hui ? (le 'bon gras' pour le cerveau : poissons gras, noix, graines, huile)", 
  options: ["Plusieurs fois aujourd’hui", "Oui, une fois", "Pas aujourd’hui", "Je n’en mange presque jamais"] 
},
  { q: "Combien d’heures as-tu dormi ?", options: ["8 heures ou plus", "6 à 7 heures", "4 à 5 heures", "Moins de 4 heures"] }
];

let currentQ = 0;
let totalScore = 0;

function startQuiz() {
  document.getElementById('homePage').style.display = 'none';
  document.getElementById('quizContainer').style.display = 'block';
  displayQuestion();
}

function displayQuestion() {
  const qText = document.getElementById('questionText');
  const optBox = document.getElementById('optionsContainer');
  optBox.innerHTML = '';
  
  qText.textContent = questions[currentQ].q;
  
  // Attribution des points : 4, 3, 2, 1
  questions[currentQ].options.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.className = "opt-btn";
    btn.onclick = () => selectOption(4 - index); 
    optBox.appendChild(btn);
  });
}

function selectOption(pts) {
  totalScore += pts;
  currentQ++;
  if (currentQ < questions.length) {
    displayQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('quizContainer').style.display = 'none';
  document.getElementById('resultBox').style.display = 'block';
  document.getElementById('finalScore').textContent = totalScore;
  
  let msg = "";
  if (totalScore <= 5) {
    msg = "Tes habitudes actuelles peuvent avoir un impact sur ton bien-être mental. Aujourd’hui, environ 1 jeune sur 4 déclare souffrir de symptômes dépressifs et le manque de sommeil ou une mauvaise alimentation peuvent aggraver le stress et l’anxiété. Commence par des changements simples : prendre un petit-déjeuner, ajouter au moins 1 fruit ou légume par jour et essayer de dormir davantage. Ces petits pas peuvent déjà améliorer ton énergie et ton humeur.";
  } else if (totalScore <= 10) {
    msg = "Tu es sur la bonne voie mais certaines habitudes peuvent encore affecter ta concentration et ta santé mentale. Par exemple, les lycéens devraient dormir environ 9 à 10 heures par nuit pour un bon fonctionnement du cerveau. Essaie de réduire les boissons sucrées, d’ajouter plus de fruits et légumes et d’avoir un rythme de sommeil plus régulier pour mieux gérer le stress et la fatigue.";
  } else if (totalScore <= 15) {
    msg = "Tes habitudes sont globalement bonnes. Continue à maintenir une alimentation variée et un sommeil suffisant, car le sommeil améliore la mémoire, l’humeur et la concentration. Tu peux encore progresser en consommant plus d’aliments bénéfiques pour le cerveau comme les poissons gras, les noix ou les fruits, et en gardant des horaires de sommeil réguliers.";
  } else {
    msg = "Bravo ! Tes habitudes sont favorables à ton cerveau et à ta santé mentale. Une alimentation équilibrée et un sommeil suffisant contribuent à réduire le stress et à améliorer la concentration et l’humeur. Continue à garder cet équilibre et n’hésite pas à partager ces bonnes pratiques autour de toi pour encourager d’autres jeunes à prendre soin de leur santé mentale.";
  }
  
  document.getElementById('comment').textContent = msg;
}