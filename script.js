const inputImg= document.getElementById("inputimg");
const imgView= document.getElementById("imgview");
const result = document.getElementById("result");

/* change= when change happens will display on webpage*/
inputImg.addEventListener("change",()=>{
	const file = inputImg.files[0];
	displayImage(URL.createObjectURL(file));
});


/* got imag efrom inupt in html*/

function displayImage(imgLink){
	/* location of uploaded image = inputImg.files[0 */
	/* make image link*/
	/*` is BACKTICK used for yrl */
	

	imgView.style.backgroundImage=`url(${imgLink})`;
	imgView.textContent="";
	imgView.style.border=0;
}	

	/* const can be reassigned but let can */

function downloadImage(imageData){
	const bytes = atob(imageData.split(",")[1]);  /*base64 to binary*/
	const array = new Uint8Array(bytes.length); /*binary in array*/
	for (let i = 0; i < bytes.length; i++) array[i] = bytes.charCodeAt(i);
	const processedimage = new Blob([array], { type: "image/png" });
	return (processedimage)
}

function downloadmap(map){
	const downloadImg = document.getElementById("downloadmap");
	downloadImg.href = URL.createObjectURL(map);
	downloadImg.download = "deltaferritemap.png";
	downloadImg.hidden = false;	
}

function downloadall(map,image){
	const downloadImg = document.getElementById("downloadallImage");
	downloadImg.href = URL.createObjectURL(image);
	downloadImg.download = "deltaferriteimage.png";
	downloadImg.hidden = false;	
}

async function sendImagetobackend() {
    /*async = gives java script a Promise. A Promise is an object representing a result that will be available later.*/ 
	const imageinfotosend = new FormData();
	imageinfotosend.append("imageofdf", inputImg.files[0], "deltaferriteimage.tiff");

	const response = await fetch("https://sample-backend-988589084835.europe-west1.run.app/img_inbox", {
		method: "POST",
		body: imageinfotosend,
	});

	const output = await response.json();
		const display= output.Processed_Image;
		const percentageresult= output.Image_Properties;
		const map = output["d-Ferrite_Mask"];

	
	displayImage(`data:image/png;base64,${display}`);
	let maptodownload=downloadImage(`data:image/png;base64,${map}`);
	let imagedownload=downloadImage(`data:image/png;base64,${display}`);
	downloadmap(maptodownload);
	downloadall(maptodownload,imagedownload);

	const percentage = atob(percentageresult).match(/[\d.]+/)[0];
	result.textContent = `Result: ${Number(percentage).toFixed(2)}%`;

}
