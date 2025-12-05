function showSummary() {
    document.getElementById("summaryName").innerText =
        document.getElementById("nameInput").value;

    document.getElementById("summaryDropdown").innerText =
        document.getElementById("dropdown").value;

    const gender = document.querySelector('input[name="gender"]:checked');
    document.getElementById("summaryGender").innerText =
        gender ? gender.value : "None";

    document.getElementById("summaryCheck").innerText =
        document.getElementById("agreeCheck").checked ? "Yes" : "No";

    document.getElementById("summarySlider").innerText =
        document.getElementById("volumeSlider").value;
}

// Slider tooltip
const slider = document.getElementById("volumeSlider");
const sliderValue = document.getElementById("sliderValue");

slider.addEventListener("input", function() {
    sliderValue.innerText = this.value;

    const percent = (this.value - this.min) / (this.max - this.min);
    sliderValue.style.left = `calc(${percent * 100}% )`;
});

// Modal functions
function openModal(text) {
    const modal = document.getElementById("modal");
    const modalText = document.getElementById("modalText");
    modalText.innerText = text;
    modal.style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// Close modal by clicking outside content
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

let currentIndex = { image: 0, video: 0 };

function showSlide(type, index) {
    const track = document.getElementById(type + 'Track');
    const items = track.querySelectorAll(type === 'image' ? '.carousel-item' : '.carousel-video');
    const total = items.length;

    if (index < 0) currentIndex[type] = total - (type === 'image' ? 3 : 1);
    else if (index > total - (type === 'image' ? 3 : 1)) currentIndex[type] = 0;
    else currentIndex[type] = index;

    const itemWidth = items[0].getBoundingClientRect().width + (type === 'image' ? 10 : 0);
    track.style.transform = `translateX(-${itemWidth * currentIndex[type]}px)`;
}

function nextSlide(type) {
    showSlide(type, currentIndex[type] + 1);
}

function prevSlide(type) {
    showSlide(type, currentIndex[type] - 1);
}

// IMAGE AUTO-SLIDE (always)
setInterval(() => { nextSlide('image'); }, 5000);

// VIDEO AUTO-SLIDE (only if video not playing)
setInterval(() => {
    const videos = document.querySelectorAll('.carousel-video');
    let anyPlaying = false;
    videos.forEach(v => { if (!v.paused) anyPlaying = true; });

    if (!anyPlaying) {
        nextSlide('video');
    }
}, 5000);



