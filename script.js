function countText() {
    const text = document.getElementById("textInput").value;

    const words = text.trim().split(/\s+/).filter(word => word !== "");

    document.getElementById("wordCount").textContent = words.length;
    document.getElementById("charCount").textContent = text.length;
    document.getElementById("charNoSpace").textContent =
    text.replace(/\s/g, "").length;

}

document.getElementById("textInput").addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey){
        e.preventDefault();
        countText();
    }
});