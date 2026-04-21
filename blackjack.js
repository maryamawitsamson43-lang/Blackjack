let card=['1','2','3','4','5','6','7','8','9','10','J','Q','K','A'];
let suit=['♥','♦','♠','♣'];
var point=0;
let get=false;
let c1;
let c2;
let arr=[];
let sum=0;
const startgame=document.getElementById('startgame');
const h=document.getElementById('h');
const cardhtml=document.getElementById('cards');
const sumhtml=document.getElementById('sum');
const newgame=document.getElementById('new');
console.log(sumhtml);
let mess;                                         
function getfun(point){
    if (get===false){
       return --point;
}
else{
   return ++point;
}}
function general() {
   if (sum<21){
         get=true;
    mess="You are below 21, do you want to draw a new card?";
    console.log(mess);
    


}
else if (sum===21){
    get=false;
    mess="Congratulations! You have a Blackjack!";
    
    getfun(point);
}
else{
   get=false;
    mess="You are above 21, you lose!";
   
    getfun(point);
  
}
h.textContent=mess;
};
 
startgame.addEventListener('click', function(){
   c1= randomcard();
 c2= randomcard();
   
    arr.push(c1);
    arr.push(c2);
   
     cardhtml.innerHTML="Cards: ";
    for(let i=0;i<arr.length;i++){
        cardhtml.innerHTML+=arr[i]+" ";

    }
    
     sum=arr[0]+arr[1];
    sumhtml.innerHTML="Sum: "+sum;
    

    general(); 
});
let couter=2;
newgame.addEventListener('click', function newgame(){
    if (get===true ){
        console.log(get);
   let c3= randomcard();
    arr.push(c3);

                  sum=sum+arr[couter];
                  

cardhtml.textContent=cardhtml.innerHTML+" "+String(arr[couter]);
sumhtml.textContent="Sum: "+String(sum);
console.log(sum);

couter++;}

general();
});

function randomcard(){
    return Math.floor(Math.random()*13)+1;
}