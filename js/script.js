console.log("script.js loaded");

const button = document.querySelector("#fetch-gif-btn");
const gifContainer = document.querySelector("#gif-container");

button.addEventListener("click", async () => {
    const apiKey = "YOUR_API_KEY_HERE";
    const endpoint = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=side+eye&limit=10`;
    
    const response = await fetch(endpoint);
    const data = await response.json();
    const images = data.data.map(gif => gif.images.original.url);

    gifContainer.innerHTML = ""; // Clear previous GIFs
    images.forEach(url => {
        gifContainer.innerHTML += `<img src="${url}" class="col-3 mb-3">`;
    });
});