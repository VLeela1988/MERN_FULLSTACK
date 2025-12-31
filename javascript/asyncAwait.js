async function asyncAwaitExample(){
    var promise= new Promise((asyncAwait)=>{
        setTimeout(()=>{
            asyncAwait("This is the sample of Asyc/Await")},1000);
                    
        });

        console.log(await promise);
    
}
asyncAwaitExample()