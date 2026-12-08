const inputImg= document.getElementById("inputimg");
const imgView= document.getElementById("imgview");
const result = document.getElementById("result");

/* change= when change happens will display on webpage*/
inputImg.addEventListener("change",()=>{
	const file = inputImg.files[0];
	if (!file) return;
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

	

	/* const can be reassigned but let can */

	const downloadImg = document.getElementById("downloadImage");
	downloadImg.href = imgLink;
	downloadImg.download = "deltaferriteimage.png";
	downloadImg.hidden = false;
	
}

function formatReturn(data) {
	if (!data) return null;
		/* two lines is or */
	if (data.startsWith("data:") || data.startsWith("http")) return data;
	return `data:image/png;base64,${data}`;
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
	console.log("Backend response:", output);
	const image = formatReturn(output.processed_image);
}

const percentageresult = output.ferrite_percentage ?? output.percentage ?? output.result;
if (percentageresult !== undefined) {
	result.textContent = `Result: ${Number(percentageresult).toFixed(2)}%`;
}
