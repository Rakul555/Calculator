let str1=""
function buttonclick(ele){
    str1+=ele;
    document.querySelector('.input-box').value=str1;
}
function buttonequal(){
    if(str1==""){
        return
    }
    let val=eval(str1)
    if(val==Infinity){
        val="Syntax Error !"
    }
    str1=val.toString();
    document.querySelector('.input-box').value=val;
}
function buttonclear(){
    str1=""
    document.querySelector('.input-box').value=str1;
}
function buttondelete(){
    str1=str1.slice(0,-1)
    document.querySelector('.input-box').value=str1;
}