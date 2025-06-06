let len=document.querySelectorAll(".nav-container2").length;

for(let i=0;i<len;i++)
{
    document.querySelector(".nav-search").addEventListener("click",function(){
        document.querySelectorAll(".nav-container2")[i].style.opacity="0.3";
        
    })
};
document.querySelector(".nav-search").addEventListener("click",myFun)
function myFun(){
document.querySelector(".nav-search").style.width="700px";
document.querySelector(".nav-search").style.opacity="1";


}
document.getElementById("theme-select").addEventListener("change", changeTheme);
    function changeTheme() {
        const selectedTheme = document.getElementById("theme-select").value;
        if (selectedTheme === "dark") {
            document.documentElement.style.setProperty('--background-color', 'black');
            document.documentElement.style.setProperty('--text-color', 'white');
            document.documentElement.style.setProperty('--primary-color', '#1DB954');
            document.documentElement.style.setProperty('--secondary-color', '#B3B3B3');
            document.documentElement.style.setProperty('--hover-color', 'white');
            document.documentElement.style.setProperty('--card-color', '#423f3f');
        } else if (selectedTheme === "light") {
            document.documentElement.style.setProperty('--background-color', 'white');
            document.documentElement.style.setProperty('--text-color', 'black');
            document.documentElement.style.setProperty('--primary-color', '#007bff');
            document.documentElement.style.setProperty('--secondary-color', '#6c757d');
            document.documentElement.style.setProperty('--hover-color', 'black');
            document.documentElement.style.setProperty('--card-color', '#b8b5b5');
        }
    }