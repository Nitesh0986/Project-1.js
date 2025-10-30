const quotes = [
  "A rose by any other name would smell as sweet. - william Shakespeare",
  " All that glitters is not gold.-william Shakespeare",
  " Genius is one percent inspiration and ninety-nine percent perspiration. - Thomas Edition",
  "Success is not final, failure is not fatal",
  "The only way to do great work is to love what you do - steve jobs",
  "It does not matter how slowly you go , as long as you do not stop - Confucius",
  "you miss 100% of the shots you don't take - wayne Gretzky"
]
const button = document.querySelector('button');
const quote = document.querySelector('h1');
button.addEventListener('click',()=>{
  const index = Math.floor(Math.random()*7);
  quote.textContent = quotes[index];
})
  

