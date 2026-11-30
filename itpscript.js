const imageArea= document.getElementById("imagearea");
const inputImg= document.getElementById("inputimg");
const imgView= document.getElementById("imgview");

/* change= when change happens will display on webpage*/
inputImg.addEventListener("change",()=>uploadImage(inputImg.files[0]));


/* got imag efrom inupt in html*/

function uploadImage(image){
	/* location of uploaded image = inputImg.files[0 */
	/* make image link*/
	/*` is BACKTICK used for yrl */

	let imgLink=URL.createObjectURL(image);
	imgView.style.backgroundImage=`url(${imgLink})`;
	imgView.textContent="";
	imgView.style.border=0;

	

	/* const can be reassigned but let can */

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
	const displayimage='https://sample-backend-988589084835.europe-west1.run.app/img_inbox';
	let imgLink=URL.createObjectURL(displayimage);
	imgView.style.backgroundImage=`url(${imgLink})`;
	imgView.textContent="";
	imgView.style.border=0;

}
