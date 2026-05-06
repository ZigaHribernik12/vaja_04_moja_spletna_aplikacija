console.log("JS se je naložil");

let count = 0;

function increaseCounter() {
    if(count >=100){
        alert("Dosegli ste 100 klikov!");
        return;}
  count++;
  document.getElementById("counter").innerText =
    "Število klikov: " + count;
}