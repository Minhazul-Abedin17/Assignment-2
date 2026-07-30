function averageResponseTime(times) {
    if(!Array.isArray(times)){
        return "Invalid";
    }
    else if (times.length === 0) {
        return "Invalid";
    }
    else{
    let total = 0;
        for (let i = 0; i < times.length; i++) {
            total = total + times[i];
                if(typeof times[i] !=="number"){
                return 'Invalid'
            }  
        }
        return total / times.length;
    }
}
console.log(averageResponseTime([120, 200, 150, 130]))
console.log(averageResponseTime([100, 100]))
console.log(averageResponseTime([]))
console.log(averageResponseTime([120, "200", 150]))