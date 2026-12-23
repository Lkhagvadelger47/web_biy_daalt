const reviews = [
    {
        id: 1,
        name: "Б.Сарнай",
        job: "Веб хөгжүүлэгч",
        img: "image/sarnai.PNG",
        text: "Энэхүү үйлчилгээг ашиглаж эхэлснээс хойш бидний ажлын бүтээмж мэдэгдэхүйц нэмэгдсэн. Хэрэглэхэд маш хялбар, ойлгомжтой дизайнтай бөгөөд багийн хамт олон нь үргэлж шуурхай тусалдагт баярлалаа.",
    },
    {
        id: 2,
        name: "Д.Тэмүүлэн",
        job: "UI/UX дизайнер",
        img: "image/tem.PNG",
        text: "Өнгөний зохицол, хэрэглэгчийн интерфэйс нь үнэхээр орчин үеийн шийдэлтэй болсон байна. Гар утас болон компьютер дээр ямар ч гацалтгүй, хурдан ажиллаж байгаа нь хамгийн их таалагдлаа.",
    },
    {
        id: 3,
        name: "Г.Бат-Эрдэнэ",
        job: "Гүйцэтгэх захирал",
        img: "image/bat.png",
        text: "Найдвартай, хариуцлагатай хамт олонтой хамтран ажиллахад үргэлж таатай байдаг. Бидний тавьсан шаардлага бүрийг цаг хугацаанд нь чанарын өндөр түвшинд гүйцэтгэж өгсөнд гүнээ талархаж байна.",
    },
    {
        id: 4,
        name: "Э.Анужин",
        job: "Маркетингийн менежер",
        img: "image/anu.PNG",
        text: "Манай байгууллагын борлуулалт болон харилцагчийн урсгалыг удирдахад маш том дэмжлэг болж чадсан. Цаашид улам олон шинэ боломжууд нэмэгдэнэ гэдэгт итгэлтэй байна. Амжилт хүсье!",
    },
];

const img = document.getElementById("person-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const randomBtn = document.getElementById("random-btn");

let currentItem = 0;

window.addEventListener("DOMContentLoaded", function () {
    showPerson(currentItem);
});

function showPerson(personIndex) {
    const item = reviews[personIndex];
    img.src = item.img;
    author.textContent = item.name;
    job.textContent = item.job;
    info.textContent = item.text;
}

nextBtn.addEventListener("click", function () {
    currentItem++;
    if (currentItem > reviews.length - 1) {
        currentItem = 0;
    }
     showPerson(currentItem);
});

prevBtn.addEventListener("click", function () {
    currentItem--;
    if (currentItem < 0) {
        currentItem = reviews.length - 1;
    }
    showPerson(currentItem);
});

randomBtn.addEventListener("click", function () {
    let randomNumber = Math.floor(Math.random() * reviews.length);

    if (randomNumber === currentItem) {
        randomNumber = (currentItem + 1) % reviews.length;
    }
    currentItem = randomNumber;
    showPerson(currentItem);
});

let count = 0;

const value = document.getElementById("value");
const decreaseBtn = document.getElementById("decrease-btn");
const resetBtn = document.getElementById("reset-btn");
const increaseBtn = document.getElementById("increase-btn");

function updateDisplay() {
    value.textContent = count;

    value.classList.remove("text-green-600", "text-red-600", "text-slate-900");

    if (count > 0) {
        value.classList.add("text-green-600");
    } else if (count < 0) {
        value.classList.add("text-red-600");  
    } else {
        value.classList.add("text-slate-900"); 
    }
}

decreaseBtn.addEventListener("click", function () {
    count--;
    updateDisplay();
});

resetBtn.addEventListener("click", function () {
    count = 0;
    updateDisplay();
});

increaseBtn.addEventListener("click", function () {
    count++;
    updateDisplay();
});