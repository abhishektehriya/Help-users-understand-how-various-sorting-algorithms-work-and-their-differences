const barsContainer = document.getElementById("bars");
const generateBtn = document.getElementById("generate");
const sortBtn = document.getElementById("sort");
const sizeSlider = document.getElementById("size");
const algoSelect = document.getElementById("algo");

let arr = [];

function generateArray(size = 30) {
    arr = [];
    barsContainer.innerHTML = "";
    for (let i = 0; i < size; i++) {
        const value = Math.floor(Math.random() * 300) + 20;
        arr.push(value);
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}px`;
        barsContainer.appendChild(bar);
    }
}

generateBtn.addEventListener("click", () => generateArray(sizeSlider.value));
sizeSlider.addEventListener("input", () => generateArray(sizeSlider.value));

async function swap(bar1, bar2) {
    return new Promise(resolve => {
        setTimeout(() => {
            const temp = bar1.style.height;
            bar1.style.height = bar2.style.height;
            bar2.style.height = temp;
            resolve();
        }, 50);
    });
}

// ----- Sorting Algorithms -----
async function bubbleSort() {
    const bars = document.querySelectorAll(".bar");
    for (let i = 0; i < bars.length - 1; i++) {
        for (let j = 0; j < bars.length - i - 1; j++) {
            bars[j].classList.add("active");
            bars[j + 1].classList.add("active");
            const h1 = parseInt(bars[j].style.height);
            const h2 = parseInt(bars[j + 1].style.height);
            if (h1 > h2) await swap(bars[j], bars[j + 1]);
            bars[j].classList.remove("active");
            bars[j + 1].classList.remove("active");
        }
    }
}

async function selectionSort() {
    const bars = document.querySelectorAll(".bar");
    for (let i = 0; i < bars.length; i++) {
        let min = i;
        for (let j = i + 1; j < bars.length; j++) {
            if (parseInt(bars[j].style.height) < parseInt(bars[min].style.height))
                min = j;
        }
        if (min !== i) await swap(bars[i], bars[min]);
    }
}

async function insertionSort() {
    const bars = document.querySelectorAll(".bar");
    for (let i = 1; i < bars.length; i++) {
        let j = i;
        while (j > 0 && parseInt(bars[j].style.height) < parseInt(bars[j - 1].style.height)) {
            await swap(bars[j], bars[j - 1]);
            j--;
        }
    }
}

async function mergeSort(start = 0, end = arr.length - 1) {
    if (start >= end) return;
    const mid = Math.floor((start + end) / 2);
    await mergeSort(start, mid);
    await mergeSort(mid + 1, end);
    await merge(start, mid, end);
}

async function merge(start, mid, end) {
    const bars = document.querySelectorAll(".bar");
    let left = start, right = mid + 1;
    let temp = [];
    while (left <= mid && right <= end) {
        const h1 = parseInt(bars[left].style.height);
        const h2 = parseInt(bars[right].style.height);
        if (h1 < h2) temp.push(h1), left++;
        else temp.push(h2), right++;
    }
    while (left <= mid) temp.push(parseInt(bars[left++].style.height));
    while (right <= end) temp.push(parseInt(bars[right++].style.height));
    for (let i = start; i <= end; i++) {
        await new Promise(res => setTimeout(res, 60));
        bars[i].style.height = `${temp[i - start]}px`;
    }
}

async function quickSort(start = 0, end = arr.length - 1) {
    if (start >= end) return;
    const pIndex = await partition(start, end);
    await quickSort(start, pIndex - 1);
    await quickSort(pIndex + 1, end);
}

async function partition(start, end) {
    const bars = document.querySelectorAll(".bar");
    const pivot = parseInt(bars[end].style.height);
    let i = start - 1;
    for (let j = start; j < end; j++) {
        if (parseInt(bars[j].style.height) < pivot) {
            i++;
            await swap(bars[i], bars[j]);
        }
    }
    await swap(bars[i + 1], bars[end]);
    return i + 1;
}

// ----- Sort Button -----
sortBtn.addEventListener("click", async () => {
    switch (algoSelect.value) {
        case "bubble": await bubbleSort(); break;
        case "selection": await selectionSort(); break;
        case "insertion": await insertionSort(); break;
        case "merge": await mergeSort(); break;
        case "quick": await quickSort(); break;
    }
});

generateArray(); // default load
