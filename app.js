function runCode() {
    let code = document.getElementById("code").value;
    document.getElementById("output").textContent = "⚡ كود F5MCODE تم كتابته بنجاح!";
}

function translateCode() {
    let code = document.getElementById("code").value;
    let pyCode = translateF5M(code);
    document.getElementById("output").textContent = pyCode;

    // إنشاء زر تحميل كود البايثون
    let container = document.getElementById("download-python-btn");
    if (!container) {
        container = document.createElement("div");
        container.id = "download-python-btn";
        container.style.marginTop = "10px";
        document.body.appendChild(container);
    }
    container.innerHTML = ""; // إزالة أي زر قديم

    let btn = document.createElement("button");
    btn.textContent = "تحميل البايثون 🔏";
    btn.onclick = function() {
        downloadPython(pyCode);
    };
    container.appendChild(btn);
}

// وظيفة تحميل كود بايثون كملف
function downloadPython(pyCode) {
    const blob = new Blob([pyCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "F5M.log.py";
    document.body.appendChild(a);
    a.click();
    a.remove();
}