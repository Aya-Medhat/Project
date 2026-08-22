let span = document.querySelector(".up");

span.onclick = function () {
    window.scrollTo({
        top:0,
        behavior: "smooth",
    })
};


// const allStar = document .querySelectorAll(rating .star )
// allStar .forEach((item,idx)=>{
//     item.addEventListener(click , function () {
//         for(let i=0; i<allStar. length; 1++) {
//             if(i <= idx){
//                 allStar[i] .classList.replace(bx-star , bxs-star)
//             }
//         }
//     })
// })



const rating = document.querySelectorAll('.rating i');

rating.forEach((item, index1) =>{
    item.addEventListener('click', () => {

        rating.forEach((rating, index2) =>{
            index1 >= index2 ? rating.classList.add("active") : rating .classList.remove("active") 
        });
    });
});






function showSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'flex'
}
function hideSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'none'
}
