//longest string in array by number of characters



let cou=["Hearts","Spades","Clubsss","Diamonds"];
 let max=cou[0].length;
  let mess="";
for(let i=0;i<cou.length;i++){
  
    let c=0;
    for(let j=0;j<cou[i].length;j++){
       
        c++;
    }console.log(cou[i]+": "+c);
    if(max<c){
        max=c;
       mess= cou[i]+" is the longest string";
    }
}console.log("Max: "+max);
console.log(mess);





//shift,unshift,pop,push
let arr=["ethiopia","kenya","sudan"]
arr.pop();
arr.push("uganda");
arr.shift();
arr.unshift("ethiopia is ");
console.log(arr);
