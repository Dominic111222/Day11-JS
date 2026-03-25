// function demo1()
// {
//     let numbers = [1,2,3,4,5];
//     numbers.map((value,index) => {
//         console.log(value);
    
//     })
// }
// demo1()


function printPyramid() {
    let rows = 5;

    for (let i = 1; i <= rows; i++) {
        let pattern = "";

        for (let j = 1; j <= rows - i; j++) {
            pattern += " ";
        }
    
        for (let k = 1; k <= (2 * i - 1); k++) {
            pattern += "*";
        }

        console.log()
    }
}
printPyramid();

// function filterDemo1()
// {
//     let numbers = [1,2,3,4,5];
//     const incremented = numbers.filter((value)=> value % 2 == 0);
//     console.log(incremented);
//     console.log(numbers);
// }
// filterDemo1()

// const callback = (vlaue,index)=>{
//     console.log(vlaue,index);
//     return value + 1;
// } 

// function demo1()
// {
//     let numbers = [1,2,3,4,5];
//     const incremented = numbers.map(callback);
//     console.log(incremented);
//     console.log(numbers);
// }
// demo1()
