class ApiResponse{
    constructor(statustCode,data,message="success"){
        this.statustCode = statustCode ;
        this.data =data ;
        this.message = message ;
        this.success = statustCode < 400 ;
    }
}


export {ApiResponse} ;