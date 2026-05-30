const body = document.querySelector("body");
body.style.backgroundColor = "aqua";
const container = document.querySelector("#container");
const boxDimension = document.createElement("button");
boxDimension.textContent = "Specify Square Dimension";
boxDimension.style.margin = "10px 50%";
boxDimension.style.width = "140px";
boxDimension.style.padding = "10px";
boxDimension.style.fontWeight = "600"
boxDimension.style.backgroundColor = "blue";
boxDimension.style.color = "white";
body.insertBefore(boxDimension, body.firstChild);

function specifyBoxDimension () {
    return new Promise((resolve) => {
        boxDimension.addEventListener("click", () => {
        const m = prompt("Enter m * n (rows * column) dimension of square you want to sketch \n Note: M & N must be an integer between 1 and 100 \n Enter the value for m")
        const n = prompt("Enter the value for n")
        console.log(m, n);
        resolve([m, n]);
        });
    }, {once:true});
    
};

function createSquareDiv (m, n) {
    for (let i = 1; i <= m * n; i++) {
        const newDiv = document.createElement("div");
        newDiv.classList.add("childDiv");
        const randomHue = Math.floor(Math.random() * 360);
        newDiv.style.backgroundColor = `hsl(${randomHue}, 70%, 60%)`
        newDiv.style.border = "2px solid blue";
        newDiv.style.height = "100px";
        newDiv.style.boxSizing = "border-box";
        newDiv.style.flex = `0 0 calc(100% / ${n})`;
        container.appendChild(newDiv);
        
    };
};

function displaySquares (m, n) {
    const childDivs = document.querySelectorAll(".childDiv");
    // childDiv.style.backgroundColor = 
    container.style.display = "flex";
    container.style.flexWrap = "wrap";
    childDivs.forEach((childDiv) => {
        childDiv.addEventListener("mouseover", () => {
        
        const randomHue = Math.floor(Math.random() * 360);
        childDiv.style.backgroundColor = `hsl(${randomHue}, 70%, 60%)`;
    });
    });
    
};

async function main () {
    // body.style.outline = "2px solid black";
    const dimensions = await specifyBoxDimension();
    console.log(dimensions);
    await createSquareDiv(...dimensions);
    await displaySquares(...dimensions);
};

const start_program = main()