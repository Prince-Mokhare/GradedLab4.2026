const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");
const expected = document.getElementById("expected");
const actual = document.getElementById("actual");
const result = document.getElementById("result");

compareBtn.addEventListener("click", function(){
    result.innerHTML ="";
    result.className ="";

    if (!expected.value.trim()) {
        result.innerHTML ="<li>Please enter text in both areas.</li>";
        return;
    }
    else if(!actual.value.trim()){
        result.innerHTML ="<li>Please enter text in both areas.</li>";
        return;
    }
    const comingLines = expected.value.split("\n");
    const realLine = actual.value.split("\n");

    let theDifference = false;

    if (comingLines.length !== realLine.length) {
        let li = document.createElement("li");
        li.textContent =`Line count differs (Expected: ${comingLines.length}, Actual: ${realLine.length})`;
        result.appendChild(li);
        theDifference = true;
    }

    comingLines.forEach((line, index) => {
        if (line !== realLine[index]) {
            let li = document.createElement("li");
            li.textContent = `Line ${index + 1} does not match`;
            result.appendChild(li);
            theDifference = true;
        }
    });

    if (theDifference) {
    result.classList.add("change");
    let top = document.createElement("li");
    top.textContent = "Texts are different";
    result.prepend(top);
    } 
    else {
    result.classList.add("nochange");
    result.innerHTML = "<li>No differences found</li>";
    }
});

clearBtn.addEventListener("click", function() {
    expected.value = "";
    actual.value = "";
    result.innerHTML = "";
    result.className = "";
});