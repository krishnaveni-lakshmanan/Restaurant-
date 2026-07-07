function bookTable(event) {
    
    event.preventDefault(); 
    
    
    alert("Table booked successfully! 🎉");
    
    
    document.getElementById('reservationForm').reset();
    
    return false;
}