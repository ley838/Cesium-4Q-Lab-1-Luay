function validateForm(){

    let customer = document.forms["checkout-form"]["customer"].value;
    document.forms["checkout-form"]["customer"].value = customer.trim();

    if(customer.trim() === ""){
        alert("Name is required!");
        return false;
    }

    return true

}