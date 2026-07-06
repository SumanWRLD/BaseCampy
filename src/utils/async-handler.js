const asyncHandler =(requestHandler)=>{
    return (req,res,next)=>{
        Promise
            .resolve(requestHandler(req,res,next))
            .catch((err)=> next(err))
    } // returning a function
}
// a HOF higher order function

export {asyncHandler}