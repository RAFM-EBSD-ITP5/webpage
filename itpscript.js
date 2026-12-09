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


function DownloadResults(imgLink){
	const downloadImg = document.getElementById("downloadImage");
	downloadImg.href = imgLink;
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

	const form = await response.formData();

		const display= form.get("inp_img_base64");
		const percentageresult= form.get("img_props");
		const map = form.get("im_pm_df");

	
+	displayImage(URL.createObjectURL(display));
	downloadImage(URL.createObjectURL(map));

	result.textContent = `Result: ${Number(percentageresult).toFixed(0)}%`;

}
