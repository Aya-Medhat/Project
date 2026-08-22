function showSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'flex'
}
function hideSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'none'
}





let span = document.querySelector(".up");

span.onclick = function () {
    window.scrollTo({
        top:0,
        behavior: "smooth",
    })
};