// ☁ Cloudinary Config

const CLOUD_NAME = "dpghvm4tc";

// ☁ Cloudinary Config



const UPLOAD_PRESET = "deepaksingh";

// 🔥 Firebase Access

const db = window.db;

// 🎯 Elements

const fileInput =
document.getElementById("fileInput");

const linkInput =
document.getElementById("linkInput");

const qrImage =
document.getElementById("qrImage");

const preview =
document.getElementById("preview");

const downloadBtn =
document.getElementById("downloadBtn");

const statusText =
document.getElementById("status");

/* 🚀 Main Function */

async function uploadImage(){

const files =
fileInput.files;

const link =
linkInput.value.trim();

/* 🔗 LINK QR */

if(link !== ""){

statusText.innerHTML =
"🔗 Generating Link QR...";

QRCode.toDataURL(link,function(err,url){

qrImage.src = url;

qrImage.style.display =
"block";

downloadBtn.style.display =
"block";

preview.style.display =
"none";

statusText.innerHTML =
"✅ Link QR Generated";

});

return;

}

/* 🖼 IMAGE CHECK */

if(files.length === 0){

alert(
"Select Images or Enter Link"
);

return;

}

statusText.innerHTML =
"⏳ Uploading Images...";

let uploadedLinks = [];

let uploadedCount = 0;

/* ⚡ PARALLEL UPLOAD */

const uploadPromises = [];

for(let i = 0; i < files.length; i++){

const formData =
new FormData();

formData.append(
"file",
files[i]
);

formData.append(
"upload_preset",
UPLOAD_PRESET
);

const uploadPromise = fetch(

`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,

{
method:"POST",
body:formData
}

)

.then(res => res.json())

.then(data => {

if(data.secure_url){

uploadedLinks.push(
data.secure_url
);

uploadedCount++;

statusText.innerHTML =

`⚡ Uploaded ${uploadedCount}/${files.length}`;

}

else{

console.log(data);

}

})

.catch(error => {

console.log(error);

});

uploadPromises.push(
uploadPromise
);

}

/* 🚀 WAIT */

await Promise.allSettled(
uploadPromises
);

/* ❌ FAIL */

if(uploadedLinks.length === 0){

statusText.innerHTML =
"❌ Upload Failed";

return;

}

/* 🔥 SAVE FIREBASE */

statusText.innerHTML =
"🔥 Saving Gallery...";

let docRef;

try{

docRef = await window.addDoc(

window.collection(
window.db,
"galleries"
),

{

images: uploadedLinks,

createdAt: Date.now()

}

);

}

catch(error){

console.log(error);

statusText.innerHTML =
"❌ Firebase Save Failed";

return;

}

/* 🆔 GALLERY ID */

const galleryId =
docRef.id;

/* 🌐 GALLERY URL */

const galleryURL =

`${window.location.origin}/gallery.html?id=${galleryId}`;

/* 📱 QR GENERATE */

QRCode.toDataURL(galleryURL,function(err,url){

qrImage.src = url;

qrImage.style.display =
"block";

downloadBtn.style.display =
"block";

preview.style.display =
"none";

statusText.innerHTML =
"✅ QR Generated Successfully 🚀";

});

}

/* ⬇ DOWNLOAD QR */

function downloadQR(){

const link =
document.createElement("a");

link.href =
qrImage.src;

link.download =
"QRCode.png";

link.click();

}