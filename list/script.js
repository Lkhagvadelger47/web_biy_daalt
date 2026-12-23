const form = document.getElementById("form");
const input = document.getElementById("input");
const submitBtn = document.getElementById("submit-btn");
const list = document.getElementById("list");
const clearBtn = document.getElementById("clear-btn");

let editTarget = null;

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    if (editTarget) {
        editTarget.textContent = text;
        editTarget = null;
        submitBtn.textContent = "Submit";
    } else {
        const item = document.createElement("div");
        item.className = "flex justify-between items-center px-3 py-1.5 hover:bg-slate-50 rounded";
        item.innerHTML = `
            <span class="text-slate-800">${text}</span>
            <div class="flex gap-3">
                <button class="edit-btn text-green-500 hover:text-green-700"><i class="fas fa-edit"></i></button>
                <button class="delete-btn text-red-500 hover:text-red-700"><i class="fas fa-trash"></i></button>
            </div>
    `;

        item.querySelector(".delete-btn").onclick = () => {
            item.remove();
            if (list.children.length === 0) clearBtn.classList.add("hidden");
        };

        item.querySelector(".edit-btn").onclick = () => {
            editTarget = item.querySelector("span");
            input.value = editTarget.textContent;
            submitBtn.textContent = "Edit";
            input.focus();
        };

        list.appendChild(item);
        clearBtn.classList.remove("hidden");
    }

    input.value = "";
});

clearBtn.onclick = () => {
    list.innerHTML = "";
    clearBtn.classList.add("hidden");
    editTarget = null;
    submitBtn.textContent = "Submit";
    input.value = "";
};