const cl = console.log;

function snakbar(msg,icon) {
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000,
    })
    
}

function fetchProdId(){

    setTimeout(() => {
        let err = Math.random() > 0.5 ? false : true
        if(!err){
            cl('Product ID fetch Successfully...!')
            fetchProdById()
        }else{
            cl('Something went wrong while fetching ID...!')
        }
    }, 900);
}

function fetchProdById(){
    setTimeout(() => {
        let err = Math.random() > 0.5 ? false :true
        if(!err){
            cl('Product Data fetched successfully...!')
            
            fetchReviews()
        }else{
            cl('Something went wrong while fetching product data...!')
        }
        

    }, 700);
}

function fetchReviews(){
    setTimeout(() => {
        let err = Math.random() > 0.5 ? false : true ;
        if(!err){
            cl('Product Review fetched successfully...!')
        }else{
            cl('Something went wrong while fetching product data...!')
        }
        
    }, 500);
}

fetchProdId()