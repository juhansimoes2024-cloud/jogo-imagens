const images = [
    {src: "https://picsum.photos/id/237/400/300", answer: "cachorro"},
    {src: "https://plus.unsplash.com/premium_photo-1676478746990-4ef5c8ef234a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", answer: "flor"},
    {src: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", answer: "carro"},
    {src: "https://picsum.photos/id/1043/400/300", answer: "floresta"},
    {src: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=843&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", answer: "gato"},
    {src: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", answer: "casa"}
];

let currentIndex = 0;

const imageElement = document.getElementById("image");
const answerInput = document.getElementById("answer");
const submitButton = document.getElementById("submit");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next");

function loadImage() {
    const currentImage = images[currentIndex];
    imageElement.src = currentImage.src;
    answerInput.value = "";
    feedback.textContent = "";
    nextButton.style.display = "none";
}

submitButton.addEventListener("click", () => {
    const userAnswer = answerInput.value.trim().toLowerCase();
    if(userAnswer === images[currentIndex].answer.toLowerCase()) {
        feedback.textContent = "✅ Correto!";
        nextButton.style.display = "inline-block";
    } else {
        feedback.textContent = "❌ Tente novamente!";
    }
});

nextButton.addEventListener("click", () => {
    currentIndex++;
    if(currentIndex >= images.length) {
        feedback.textContent = "🎉 Parabéns! Você terminou o jogo!";
        imageElement.style.display = "none";
        answerInput.style.display = "none";
        submitButton.style.display = "none";
        nextButton.style.display = "none";
    } else {
        loadImage();
    }
});

// Carrega a primeira imagem
loadImage();
