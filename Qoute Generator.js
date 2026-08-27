
const Generator = document.getElementById("Generator");

const FocusButton = document.getElementById("Focus");
const ConsistencyButton = document.getElementById("Consistency");
const FaithButton = document.getElementById("Faith");
const RandomBtn = document.getElementById("RandomBtn");


RandomBtn.addEventListener("click", function() {
    showRandomQuote(randomquotes)
   ;
});


FocusButton.addEventListener("click", function() {
    showRandomQuote(focusQuotes)
   ;
});

ConsistencyButton.addEventListener("click", function() {
    showRandomQuote(consistencyQuotes)
    ;
});

FaithButton.addEventListener("click", function() {
    showRandomQuote(faithQuotes)
    ;
   
});


function showRandomQuote(items) {
    const randomIndex = Math.floor(Math.random() * items.length);
    Generator.textContent = items[randomIndex];
}


const focusQuotes = [
    "Focus is the key to success. Stay focused on your goals and you will achieve them.",
    "Focus on the present moment and give it your full attention. This is where true productivity and creativity happen.",
    "Focus on your strengths and use them to your advantage. This will help you achieve your goals faster and with less effort.",
    
];

const consistencyQuotes = [
    "Consistency is the key to progress. Keep working towards your goals every day, and you will see results.",
    "Consistency is the key to mastery. Keep practicing and improving, and you will achieve your goals.",
    "Consistency is the key to success. Keep working hard and stay committed to your vision."

];


    const faithQuotes = [
    "Faith is the key to belief. Believe in yourself and your abilities, and you will achieve great things.",
    "Faith is the key to hope. Keep believing in a better future, and you will find the strength to overcome any obstacle.",
    "Faith is the key to resilience. When you have faith in yourself and your abilities, you can bounce back from any setback and keep moving forward."
    
];

const randomquotes = [
    "Focus is the key to success. Stay focused on your goals and you will achieve them.",
    "Focus on the present moment and give it your full attention. This is where true productivity and creativity happen.",
    "Focus on your strengths and use them to your advantage. This will help you achieve your goals faster and with less effort.",
    "Consistency is the key to progress. Keep working towards your goals every day, and you will see results.",
    "Consistency is the key to mastery. Keep practicing and improving, and you will achieve your goals.",
    "Consistency is the key to success. Keep working hard and stay committed to your vision."
    ,
    "Faith is the key to belief. Believe in yourself and your abilities, and you will achieve great things.",
    "Faith is the key to hope. Keep believing in a better future, and you will find the strength to overcome any obstacle.",
    "Faith is the key to resilience. When you have faith in yourself and your abilities, you can bounce back from any setback and keep moving forward."
];
 





    



