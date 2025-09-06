document.addEventListener('DOMContentLoaded',function(){
    const header=document.querySelector('.heading');

    function toggleHeaderTransparency(){
       if (window.scrollY>0){
        header.classList.add('transparent');
       }else{
        header.classList.remove('transparent');
       }

    }
    window.addEventListener('scroll',toggleHeaderTransparency)
});