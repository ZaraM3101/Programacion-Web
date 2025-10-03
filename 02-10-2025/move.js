document.getElementById("bookingForm").addEventListener("submit", function(event){
    event.preventDefault();
    alert("Su envío fue exitoso! <3");
    this.reset();
});
