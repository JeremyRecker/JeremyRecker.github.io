let isDark = false
function toggleDarkMode(){
    isDark = !isDark
    document.body.style.background = isDark ? "black" : "white";
    document.body.style.color = isDark ? "white" : "black";
}