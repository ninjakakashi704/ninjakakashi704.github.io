const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const result = document.getElementById("result");

let scanning = false;

async function startCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
    });
    video.srcObject = stream;
    scanning = true;
    requestAnimationFrame(processFrame);
}

function processFrame() {
    if (!scanning) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0);

    let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    enhanceImage(imageData);

    requestAnimationFrame(processFrame);
}

function enhanceImage(imageData) {
    let data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
        let avg = (data[i] + data[i+1] + data[i+2]) / 3;

        // Auto contrast boost
        avg = avg > 128 ? 255 : 0;

        data[i] = avg;
        data[i+1] = avg;
        data[i+2] = avg;
    }

    ctx.putImageData(imageData, 0, 0);

    detectStrand(imageData);
}

function detectStrand(imageData) {
    // Placeholder advanced detection logic
    // Here you can plug your strand decoding algorithm

    // Fake detection simulation
    if (Math.random() > 0.995) {
        result.innerText = "Strand Detected ✅";
        scanning = false;
    }
}

function importImage() {
    document.getElementById("fileInput").click();
}

document.getElementById("fileInput").addEventListener("change", function(e){
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = function(event){
        const img = new Image();
        img.onload = function(){
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img,0,0);
            let imageData = ctx.getImageData(0,0,canvas.width,canvas.height);
            enhanceImage(imageData);
        }
        img.src = event.target.result;
    }
    reader.readAsDataURL(file);
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js');
}