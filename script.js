const gameBoard = (function(){
    const gameBoard = ["0","1","2","3","4","5","6","7","8"]
    function printArray(){
        let rows= [],str = "";
        for(let i = 0; i < gameBoard.length; i++){
            if(i === 2 || i === 5 || i === 8){
                str += gameBoard[i];
                rows.push([...str]);
                str = ""
            }
            else
                str += gameBoard[i];
        }
        return rows;
    }
    function addInput(marker,pos){
        gameBoard[pos] = marker;
        return printArray();
    }
    return {gameBoard,printArray,addInput};
})()
console.log(gameBoard.addInput('X',0));