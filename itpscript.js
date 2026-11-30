const imageArea= document.getElementById("imagearea");
const inputImg= document.getElementById("inputimg");
const imgView= document.getElementById("imgview");

/* change= when change happens will display on webpage*/
inputImg.addEventListener("change",uploadImage);


/* got imag efrom inupt in html*/

function uploadImage(){
	const deltaferriteimage = inputImg.files[0];
	/* location of uploaded image = inputImg.files[0 */
	/* make image link*/
	/*` is BACKTICK used for yrl */

	let imgLink=URL.createObjectURL(inputImg.files[0]);
	imgView.style.backgroundImage=`url(${imgLink})`;
	imgView.textContent="";
	imgView.style.border=0;

	

	/* const can be reassigned but let can */

	const downloadImg = document.getElementById("downloadImage");
	downloadImg.href = imgLink;
	downloadImg.download = "deltaferriteimage.png";
	downloadImg.hidden = false;
	
	sendImagetobackend(inputImg.files[0]);
	
}
async function sendImagetobackend(deltaferriteimage) {
    /*async = gives java script a Promise. A Promise is an object representing a result that will be available later.*/ 
	const imageinfotosend = new FormData();
	imageinfotosend.append("imageofdf", inputImg.files[0], "deltaferriteimage.tiff");

	const response = await fetch("https://sample-backend-988589084835.europe-west1.run.app/img_inbox", {
		method: "POST",
		body: imageinfotosend,
	});
	const displayimage='https://cdn.britannica.com/36/234736-050-4AC5B6D5/Scottish-fold-cat.jpg';
	imgView.style.backgroundImage=`url(${displayimage})`;

}
