function generateOutput(input:number[]){
    let index = 0;
    for(let i = 0;i<input.length;i++){
        if(input[i]!=0){
            input[index++] = input[i];
        }
    }
    while(index<input.length-1){
        input[index++] = 0;
    }
}