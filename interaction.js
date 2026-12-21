let carousel = document.getElementById("carousel");

let caption = document.getElementById("caption");

let buttons = document.querySelectorAll(".interactive-btn");

let images = [
	"Art/3DModeling/TableSettingLightingUpdate.jpg",
	"Art/FineArts/GalaxyUnbounded.png",
	"Art/Photography/Flowers.jpg",
	"Art/3DModeling/3DCaveSetting.jpg",
	"Art/FineArts/Phoenix.jpg",
	"Art/Photography/Paw.jpg",
	"Art/3DModeling/CabinScene.jpg",
	"Art/FineArts/ButterChicken.png"
];

let test = [
	"1 out of 8",
	"2 out of 8",
	"3 out of 8",
	"4 out of 8",
	"5 out of 8",
	"6 out of 8",
	"7 out of 8",
	"8 out of 8"
];

let imageNumber = 0

function showImage() {
	carousel.innerHTML = '<img src="' + images[imageNumber] + '">';
	caption.innerHTML = test[imageNumber];
}

function nextImage() {
	imageNumber++;
	if (imageNumber >= images.length){
		imageNumber = 0;
	}
	showImage();
}

function previousImage() {
	imageNumber--;
	if (imageNumber < 0) {
		imageNumber = images.length - 1;
	}
	showImage();
}

for(let i = 0; i < buttons.length; i++){
	buttons[i].addEventListener("click", function (event){
		if (event.target.id === "next"){
			nextImage();
		}
		if (event.target.id === "previous"){
			previousImage();
		}
	});
}