/**
 * @param {string} s
 * @return {string}
 */
var minRemoveToMakeValid = function(s) {
    
    // a)b(c)d
    // create a stack
    // loop 
    // if i hit === "(" than i will push the idx inside a stack - 3 push karugi 
    //  if i hit === ")" than i will check ki stack mai kuch hai ki nahi agar nahi tho kuch nahi karugi continue kar jaugi  i will pop "(" from stack 
    // loop end 
    // jo baad mai rh rajega woh idx array se split karugi fir idx chck karugi fir arr[i] = '' rakh do join marro 

    let arr = s.split(""); 
    let stack = []; 

    for(let i = 0 ; i  < s.length ; i++){
        let ch = arr[i];
        if(ch === "("){
            stack.push(i); 
        }
           
        if(ch === ")"){
            if(stack.length > 0){
                stack.pop(); 
            }else {
                arr[i] = "";
            }
        }
    }
    
    for (let idx of stack) {
        arr[idx] = "";
    }
    return arr.join("");
};