<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ultra AI Scanner</title>

<link rel="manifest" href="manifest.json">

<style>
body{
margin:0;
background:#0a0a0a;
font-family:-apple-system,BlinkMacSystemFont,sans-serif;
color:white;
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
height:100vh;
}

.glass{
background:rgba(255,255,255,0.05);
backdrop-filter:blur(25px);
padding:25px;
border-radius:25px;
box-shadow:0 0 50px rgba(0,255,255,0.15);
width:95%;
max-width:420px;
text-align:center;
}

button{
margin-top:10px;
padding:12px 18px;
border:none;
border-radius:20px;
background:#00ffff;
color:black;
font-weight:bold;
cursor:pointer;
transition:0.3s;
}

button:hover{
transform:scale(1.05);
}

video,canvas{
width:100%;
border-radius:15px;
margin-top:15px;
display:none;
}

h2{
letter-spacing:2px;
}
</style>
</head>

<body>

<div class="glass">
<h2>💀 ULTRA AI SCANNER</h2>

<button onclick="startCamera()">Start Camera</button>
<button onclick="processFrame()">AI Enhance</button>
<input type="file" accept="image/*" onchange="importImage(event)" style="margin-top:10px;">

<video id="video" autoplay></video>
<canvas id="canvas"></canvas>

</div>

<script>
let video = document.getElementById("video");
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

function startCamera(){
navigator.mediaDevices.getUserMedia({video:true})
.then(stream=>{
video.srcObject = stream;
video.style.display="block";
});
}

function importImage(event){
let img = new Image();
img.onload = function(){
canvas.width = img.width;
canvas.height = img.height;
ctx.drawImage(img,0,0);
canvas.style.display="block";
}
img.src = URL.createObjectURL(event.target.files[0]);
}

function processFrame(){
canvas.width = video.videoWidth;
canvas.height = video.videoHeight;
ctx.drawImage(video,0,0);

let imageData = ctx.getImageData(0,0,canvas.width,canvas.height);
let data = imageData.data;

for(let i=0;i<data.length;i+=4){

// Auto Brightness
data[i] = Math.min(255, data[i]*1.3);
data[i+1] = Math.min(255, data[i+1]*1.3);
data[i+2] = Math.min(255, data[i+2]*1.3);

// Edge Detection (simple)
let avg = (data[i] + data[i+1] + data[i+2]) / 3;
if(avg > 150){
data[i] = 255;
data[i+1] = 255;
data[i+2] = 255;
}else{
data[i] = 0;
data[i+1] = 0;
data[i+2] = 0;
}
}

ctx.putImageData(imageData,0,0);
canvas.style.display="block";
}

// Offline Mode
if('serviceWorker' in navigator){
navigator.serviceWorker.register('service-worker.js');
}
</script>

</body>
</html>
