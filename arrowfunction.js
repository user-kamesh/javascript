let Arrow = (name)=>{
    console.log(`NAME:${name}`);
}
Arrow("k")

//2

let Prime = (num)=>{
    let i=0;
    let found =0;
    for(i=0;i<num;i++){
        num%i==0;
        found++;
    }

    if(found==2){console.log("Prime")}
        
        
      else{console.log("Not Prime")}
}
Prime(12)

3//

let whileprime=(nums)=>{
    let i=0;
    let found=0;
    while(i<nums)
        {

        if(nums%i){
     
        found++;}
           i++;

    }
    if(found==2){console.log("prime")}
        else {console.log("Not Prime")}
}

whileprime(12)


let Arr = ["Html","CSS","Javacsript"]

let arrfunction =(A)=>{
    console.log(A);
}
arrfunction(Arr);