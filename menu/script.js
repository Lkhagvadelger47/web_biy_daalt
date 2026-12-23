const menu = [
    {
        id: 1,
        title: "Хорхог",
        category: "үндсэн хоол",
        price: "35,000₮",
        img: "image/horhog.PNG",
        desc: "Улайсгасан чулуугаар жигнэж болгосон шүүслэг хонины мах, төмс, лууван болон шинэ ногоотой уламжлалт зоог.",
    },
    {
        id: 2,
        title: "Гараар татсан бууз",
        category: "үндсэн хоол",
        price: "16,000₮",
        img: "image/buuz.PNG",
        desc: "Гараар татсан үхэр, хонины холимог мах, сонгиноор амталж жигнэсэн шүүслэг 8 ширхэг бууз, ногооны салаттай.",
    },
    {
        id: 3,
        title: "Сүүтэй цай",
        category: "цай ба ундаа",
        price: "2,000₮",
        img: "image/tsai.PNG",
        desc: "Шинэхэн сүү, ногоон цайгаар чанаж, шар тос болон хужираар амталсан халуун сүүтэй цай.",
    },
    {
        id: 4,
        title: "Шарсан хуушуур",
        category: "зууш",
        price: "12,000₮",
        img: "image/huushuur.PNG",
        desc: "Шинэхэн татсан махаар дүүргэж, алтан шаргал өнгөтэй болтол хайрсан шаржигнуур 4 ширхэг хуушуур.",
    },
    {
        id: 5,
        title: "Гурилтай шөл",
        category: "шөлтэй хоол",
        price: "15,500₮",
        img: "image/guril.PNG",
        desc: "Гараар элдэж хэрчсэн гурил, үхрийн гол мах, төмс, луувантай өег, халуун шөл.",
    },
    {
        id: 6,
        title: "Чацарганы халуун ундаа",
        category: "цай ба ундаа",
        price: "5,500₮",
        img: "image/chatsargana.PNG",
        desc: "Монгол зэрлэг чацаргана болон зөгийн балаар баяжуулсан аминдэмээр баялаг халуун шүүс.",
    },
    {
        id: 7,
        title: "Үхрийн махтай цуйван",
        category: "үндсэн хоол",
        price: "18,000₮",
        img: "image/tsuivan.PNG",
        desc: "Жигнэсэн тасалмал гурил, зөөлөн үхрийн мах, чинжүү, байцаа, луувантай хуурсан амтат цуйван.",
    },
    {
        id: 8,
        title: "Борцтой банштай цай",
        category: "шөлтэй хоол",
        price: "16,500₮",
        img: "image/bansh.PNG",
        desc: "Нүдсэн борц, жижиг банш, шар тостой сүүтэй цайнд чанасан уламжлалт хүч тамир оруулах зоог.",
    },
    {
        id: 9,
        title: "Айраг",
        category: "цай ба ундаа",
        price: "7,000₮",
        img: "image/airag.PNG",
        desc: "Уламжлалт аргаар бүлж исгэсэн сэрүүцүүлэх үйлчилгээтэй цэвэр гүүний айраг.",
    },
    {
        id: 10,
        title: "Өрөм, боорцогны таваг",
        category: "зууш",
        price: "14,000₮",
        img: "image/boortsog.PNG",
        desc: "Шинэхэн загсаасан өрөм, шар тос, ааруул болон зөөлөн боорцогтой цайны даруулга.",
    },
];

const sectionCenter = document.getElementById("section-center");
const btnContainer = document.getElementById("btn-container");

window.addEventListener("DOMContentLoaded", function () {
    displayMenuItems(menu);
    displayMenuButtons();
});

function displayMenuItems(menuItems) {
    let displayMenu = menuItems.map( function (item) {
        return `
            <article class="grid grid-cols-1 sm:grid-cols-[225px_1fr] gap-5">
                <img 
                    src="${item.img}" 
                    alt="${item.title}" 
                    class="w-full h-[175px] sm:h-[150px] object-cover border-4 border-[#c59d5f] rounded-md"
                    />
                    <div>
                        <header class="flex justify-between items-center border-b border-dotted border-slate-400 pb-2 mb-3">
                            <h4 class="font-bold tracking-wide text-slate-800">${item.title}</h4>
                            <h4 class="font-bold tracking-wider text-[#c59d5f]">${item.price}</h4>
                        </header>
                        <p class="text-slate-500 text-sm leading-relaxed">
                            ${item.desc}
                        </p>
                    </div>
            </article>
        `;
    });

    displayMenu = displayMenu.join("");
    sectionCenter.innerHTML = displayMenu;
}

function displayMenuButtons() {
    const categories = menu.reduce(
        function (values, item) {
            if (!values.includes(item.category)) {
                values.push(item.category);
            }
            return values;
        },
        ["бүгд"]
    );

    const categoryBtns = categories
        .map( function (category) {
            return `
                <button 
                    type="button" 
                    class="filter-btn px-4 py-1.5 text-base capitalize tracking-wider text-[#c59d5f] border-2 border-[#c59d5f] rounded-md shadow-sm hover:bg-[#c59d5f] hover:text-white transition-colors duration-300 cursor-pointer" 
                    data-id="${category}"
                >
                    ${category}
                </button>
            `;
        })
        .join("");

    btnContainer.innerHTML = categoryBtns;

    const filterBtns = btnContainer.querySelectorAll(".filter-btn");

     filterBtns.forEach( function (btn) {
         btn.addEventListener("click", function (e) {
            const category = e.currentTarget.dataset.id;
            const menuCategory = menu.filter( function (menuItem) {
                if (menuItem.category === category) {
                    return menuItem;
                }
            });

            if (category === "бүгд") {
                displayMenuItems(menu);
            } else {
                displayMenuItems(menuCategory);
            }
        });
    });
}
