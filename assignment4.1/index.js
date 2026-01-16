function swapTheme(){
    const app = document.getElementById("app");
    const swapbutton = document.getElementById("swap");

    if(app.className ==="day"){
        app.className="night";
        swapbutton.className="button_night";
    }else{
        app.className="day";
        swapbutton.className="button_day";

    }
}